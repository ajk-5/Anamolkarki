"use client";

import { useEffect, useRef, useState } from "react";

const pitches = { mi: 659.255, sol: 783.991, do: 523.251, ré: 587.33 };
const notes = [
  "mi",
  "mi",
  "mi",
  "mi",
  "mi",
  "mi",
  "mi",
  "sol",
  "do",
  "ré",
  "mi",
] as const;
const beats = [1, 1, 2, 1, 1, 2, 1, 1, 1.5, 0.5, 3];

function strike(ctx: AudioContext, i: number, when: number) {
  const pan = ctx.createStereoPanner();
  pan.pan.value = (i - 5) * 0.11;
  pan.connect(ctx.destination);
  // A sustained fundamental, a close beating partial and two short metallic overtones.
  for (const [ratio, volume, decay] of [
    [1, 0.105, 2.1],
    [1.003, 0.036, 1.65],
    [2.756, 0.032, 0.64],
    [5.404, 0.013, 0.21],
  ]) {
    const tone = ctx.createOscillator();
    const env = ctx.createGain();
    tone.frequency.value = pitches[notes[i]] * ratio;
    env.gain.setValueAtTime(0, when);
    env.gain.linearRampToValueAtTime(volume, when + 0.004);
    env.gain.exponentialRampToValueAtTime(0.0001, when + decay);
    tone.connect(env).connect(pan);
    tone.start(when);
    tone.stop(when + decay);
  }
}

export default function Chimes() {
  const [sound, setSound] = useState<"ready" | "on" | "off">("ready");
  const [playing, setPlaying] = useState(false);
  const audio = useRef<AudioContext | null>(null);
  const last = useRef(-1);
  const next = useRef(0);
  const row = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);

  function silence() {
    window.clearTimeout(timer.current);
    void audio.current?.close();
    audio.current = null;
    next.current = 0;
    row.current?.getAnimations({ subtree: true }).forEach((a) => a.cancel());
  }

  useEffect(() => silence, []);

  function enable() {
    const ctx = (audio.current ??= new AudioContext());
    if (ctx.state === "suspended") void ctx.resume();
    setSound("on");
    return ctx;
  }

  function animate(i: number, delay: number, direction: number) {
    const tube = row.current?.children[i].firstElementChild;
    if (!tube) return;
    tube.animate([{ filter: "brightness(1.7)" }, { filter: "brightness(1)" }], {
      delay,
      duration: 450,
    });
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    tube.animate(
      [0, -14, 10, -6, 3, -1, 0].map((angle) => ({
        rotate: angle * direction + "deg",
        easing: "ease-in-out",
      })),
      { duration: 1050 + 40 * Math.min(i, 10 - i), delay },
    );
  }

  function play(i: number, gesture = true, direction = 1) {
    if (playing) return;
    const ctx =
      sound === "off"
        ? null
        : gesture
          ? enable()
          : (audio.current ??= new AudioContext());
    let delay = 0;
    if (ctx && (gesture || ctx.state === "running")) {
      setSound("on");
      const time = Math.max(ctx.currentTime, next.current);
      delay = (time - ctx.currentTime) * 1000;
      if (delay > 2300) return;
      strike(ctx, i, time);
      next.current = time + beats[i] * 0.16;
    }
    animate(i, delay, direction);
  }

  function melody() {
    silence();
    if (playing) {
      setPlaying(false);
      return;
    }
    const ctx = enable();
    setPlaying(true);
    let elapsed = 0;
    const start = ctx.currentTime;
    notes.forEach((_, i) => {
      strike(ctx, i, start + elapsed);
      animate(i, elapsed * 1000, 1);
      elapsed += beats[i] * 0.215;
    });
    timer.current = window.setTimeout(() => setPlaying(false), elapsed * 1000);
  }

  return (
    <>
      <div
        className="chimes"
        ref={row}
        role="group"
        aria-label="Carillon interactif"
        onPointerLeave={() => (last.current = -1)}
        onPointerUp={(e) => {
          if (e.pointerType !== "mouse") {
            last.current = -1;
            if (audio.current?.state === "suspended")
              void audio.current.resume();
          }
        }}
        onPointerCancel={() => (last.current = -1)}
        onPointerMove={(e) => {
          const box = e.currentTarget.getBoundingClientRect();
          const i = Math.floor(
            ((e.clientX - box.left) * notes.length) / box.width,
          );
          if (i < 0 || i >= notes.length || i === last.current) return;
          // Interpolate missed tubes when a sweep outruns the frame rate.
          const step = i > last.current ? 1 : -1;
          const start = last.current < 0 ? i : last.current + step;
          for (let j = start; j !== i + step; j += step)
            play(j, e.pointerType === "touch", step);
          last.current = i;
        }}
      >
        {notes.map((note, i) => (
          <button
            type="button"
            key={i}
            aria-label={`Carillon ${i + 1}, ${note}`}
            onPointerDown={() => {
              last.current = i;
              play(i);
            }}
            onClick={(e) => {
              if (!e.detail) play(i);
            }}
          >
            <span
              style={{
                height: 60 + 34 * (1 - ((i - 5) / 5) ** 2) + (i % 2) * 6 + "%",
              }}
            >
              <svg
                viewBox="0 0 40 52"
                aria-hidden="true"
                stroke="#542717"
                strokeWidth="1.3"
                strokeLinejoin="round"
              >
                <circle cx="20" cy="46" r="4.3" fill="#ffbc28" />
                <path
                  fill="currentColor"
                  d="M3 42C12 34 3 14 20 14S28 34 37 42Z"
                />
                <path
                  fill="#0003"
                  stroke="none"
                  d="M21 15Q30 19 25 41H36C29 32 35 16 21 15"
                />
                <path
                  d="M12 32Q12 23 16 21"
                  stroke="#fff9"
                  strokeWidth="3"
                  strokeLinecap="round"
                  fill="none"
                />
                <path fill="#ffcf4c" d="M8 34Q20 32 32 34L33 37Q20 35 7 37Z" />
                <rect
                  x="2"
                  y="40"
                  width="36"
                  height="5"
                  rx="2.5"
                  fill="#ffcb42"
                />
                <path d="M5 41.5H24" stroke="#fff7c0" strokeLinecap="round" />
                <path
                  fill="#e32935"
                  d="M20 10C8 -3 4 2 6 13Q7 17 17 13L10 19L16 18L20 13L24 18L30 19L23 13Q33 17 34 13C36 2 32 -3 20 10Z"
                />
                <circle cx="20" cy="11" r="3.7" fill="#ffca39" />
              </svg>
            </span>
          </button>
        ))}
      </div>
      <div className="chime-controls">
        <button
          type="button"
          className="tune"
          aria-label={playing ? "Arrêter la mélodie" : "Jouer la mélodie"}
          title={playing ? "Arrêter" : "Jouer la mélodie"}
          onClick={melody}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="currentColor"
            aria-hidden
          >
            <path d={playing ? "M3 3h10v10H3Z" : "M4 1.5 14 8 4 14.5Z"} />
          </svg>
        </button>
        <button
          type="button"
          className="sound"
          onClick={() => {
            if (sound === "on") {
              silence();
              setSound("off");
              setPlaying(false);
            } else enable();
          }}
        >
          <svg
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden
          >
            <path d="M3 9h4l5-4v14l-5-4H3Z" />
            <path
              d={
                sound === "on"
                  ? "M16 8q4 4 0 8M19 5q7 7 0 14"
                  : "m16 9 6 6m0-6-6 6"
              }
            />
          </svg>
          <span>{sound === "on" ? "Couper le son" : "Activer le son"}</span>
        </button>
      </div>
    </>
  );
}
