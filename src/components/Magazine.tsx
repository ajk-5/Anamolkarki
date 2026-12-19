"use client";
import { memo, useState, useRef, useEffect } from "react";
import { PROJECTS } from "@/lib/projects";

const Spread = memo(function Spread({ index }: { index: number }) {
  const p = PROJECTS[index];
  return (
    <article className="spread">
      <div
        className="poster"
        style={{
          backgroundColor: [
            "#be302c",
            "#16435b",
            "#434790",
            "#16716a",
            "#234ab8",
            "#732845",
          ][index % 6],
        }}
      >
        <svg viewBox="0 0 400 400" aria-hidden>
          {Array.from({ length: 25 }, (_, j) => (
            <ellipse
              key={j}
              cx="200"
              cy="200"
              rx={170 - j * 3}
              ry={60 + ((index * 6) % 90)}
              transform={`rotate(${j * (7 + index)} 200 200)`}
            />
          ))}
        </svg>
        <strong>{p.shortTitle}</strong>
      </div>
      <div className="copy">
        <small>{p.period}</small>
        <h3>{p.title.split(" — ").pop()}</h3>
        <p>{p.description[0]}</p>
        <small>{p.stack.slice(0, 4).join(" / ")}</small>
        <a href={"/projects#detail-" + index} draggable={false}>
          Découvrir le projet
        </a>
      </div>
    </article>
  );
});

// Integrate the sheet's tangent from the binding to the loose edge.
// Distances are fractions of one page. Each strip starts where the last ends.
const strips = 32;
const radius = 0.145;
function creaseAt(amount: number) {
  return 1 - amount * (1 + radius);
}
function Curl({
  index,
  other,
  amount,
  single,
}: {
  index: number;
  other: number;
  amount: number;
  single: boolean;
}) {
  const forward = other > index;
  const lift = Math.sin(Math.PI * amount);
  // Limit the bend so neither edge passes through the resting pages.
  const bend = Math.min(1.36 * lift, Math.PI * Math.min(amount, 1 - amount));
  const page = single ? 100 : 50;
  const crease = creaseAt(amount);
  const perspective = single ? 2.45 : 4;
  let x =
    single && crease < 0 ? crease + radius * Math.sin(-crease / radius) : 0;
  let z = single && crease < 0 ? radius * (1 - Math.cos(-crease / radius)) : 0;
  const parts = [];
  for (let i = 0; i < strips; i++) {
    const u = (i + 0.5) / strips;
    // A single page rolls back from its edge. A spread flexes around a fixed spine.
    const angle = single
      ? Math.min(Math.PI, Math.max(0, (u - crease) / radius))
      : Math.PI * amount + bend * (2 * u - 1);
    const dx = Math.cos(angle),
      dz = Math.sin(angle);
    const start = x,
      depth = z;
    x += dx / strips;
    z += dz / strips;
    if (single && angle >= Math.PI) break;
    if (single && (start < 0 || angle === 0)) continue;
    const back =
      dx * (perspective - depth) + dz * (start - (single ? 1 : 0)) < 0;
    const mirrored = forward === back;
    const offset = single ? i : strips + i;
    const delta = single ? 0.5 / (radius * strips) : bend / strips;
    const shade = (a: number) =>
      `rgba(20,25,48,${Math.abs(Math.sin(a)) ** 3 * 0.4})`;
    const ink = single && back ? 0.08 : 1;
    parts.push(
      <div
        key={i}
        className="paper-strip"
        style={{
          background: single && back ? "#fafbff" : undefined,
          width: `calc(${page / strips}% + 1.5px)`,
          transform: `translate3d(${(single ? 0 : 50) + start * page}cqw,0,${depth * page}cqw) rotateY(${-angle}rad)`,
        }}
      >
        <div
          className="paper-print"
          style={{
            width: "100cqw",
            transform: `translateX(${(-offset * page) / strips}%) scaleX(${(single ? !forward : mirrored) ? -1 : 1})`,
            opacity: ink,
          }}
        >
          <Spread index={back && !single ? other : index} />
        </div>
        <div
          className="sheet"
          style={{
            background: `linear-gradient(90deg,${shade(angle - delta)},${shade(angle + delta)})`,
          }}
        />
      </div>,
    );
  }
  return (
    <div
      className="curl"
      inert
      style={{
        transform: forward ? "none" : "scaleX(-1)",
        perspective: perspective * page + "cqw",
        perspectiveOrigin: single ? "100% 50%" : "50% 50%",
      }}
    >
      {parts}
    </div>
  );
}

export default function Magazine() {
  const [index, setIndex] = useState(0);
  const [turn, setTurn] = useState(0);
  const [single, setSingle] = useState(false);
  useEffect(() => {
    const mobile = matchMedia("(max-width: 700px)");
    const update = () => setSingle(mobile.matches);
    update();
    mobile.addEventListener("change", update);
    return () => mobile.removeEventListener("change", update);
  }, []);
  const drag = useRef<number | null>(null);
  const raf = useRef(0);
  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  function settle(direction: number) {
    if (raf.current) return;
    if (!PROJECTS[index + direction]) direction = 0;
    if (!direction && !turn) return;
    const start = performance.now();
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    function frame(now: number) {
      const t = reduced
        ? 1
        : Math.min(
            1,
            (now - start) / Math.max(230, 1050 * Math.abs(direction - turn)),
          );
      if (t >= 1) {
        setIndex(index + direction);
        setTurn(0);
        raf.current = 0;
      } else {
        setTurn(
          turn + (direction - turn) * (0.5 - 0.5 * Math.cos(t * Math.PI)),
        );
        raf.current = requestAnimationFrame(frame);
      }
    }
    raf.current = requestAnimationFrame(frame);
  }
  const forward = turn > 0;
  const amount = Math.abs(turn);
  const other = index + Math.sign(turn);
  const lift = Math.sin(amount * Math.PI);
  return (
    <div
      className="magazine"
      role="region"
      aria-label="Magazine des projets"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") settle(1);
        if (e.key === "ArrowLeft") settle(-1);
      }}
    >
      <div
        className="book"
        data-turning={turn !== 0}
        onPointerDown={(e) => {
          if (
            raf.current ||
            !e.isPrimary ||
            e.button !== 0 ||
            (e.target as Element).closest("a")
          )
            return;
          drag.current = e.clientX;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (drag.current === null || !e.isPrimary) return;
          const delta =
            (drag.current - e.clientX) / e.currentTarget.clientWidth;
          if (
            !raf.current &&
            !matchMedia("(prefers-reduced-motion: reduce)").matches
          )
            setTurn(
              PROJECTS[index + Math.sign(delta)]
                ? Math.max(-0.99, Math.min(0.99, delta))
                : 0,
            );
        }}
        onLostPointerCapture={() => {
          if (drag.current !== null) {
            drag.current = null;
            settle(0);
          }
        }}
        onPointerUp={(e) => {
          if (drag.current === null || !e.isPrimary) return;
          const moved = drag.current - e.clientX;
          drag.current = null;
          const box = e.currentTarget.getBoundingClientRect();
          settle(
            Math.abs(moved) > 38
              ? Math.sign(moved)
              : Math.abs(moved) < 5
                ? e.clientX > box.left + box.width / 2
                  ? 1
                  : -1
                : 0,
          );
        }}
      >
        <div
          className="sheet"
          style={
            turn
              ? {
                  clipPath: single
                    ? "none"
                    : forward
                      ? "inset(0 50% 0 0)"
                      : "inset(0 0 0 50%)",
                }
              : undefined
          }
        >
          <Spread index={index} />
        </div>
        {turn !== 0 && (
          <>
            <div
              className="sheet"
              inert
              style={{
                clipPath: single
                  ? forward
                    ? `inset(0 0 0 ${Math.max(0, Math.round(creaseAt(amount) * strips) / strips) * 100}%)`
                    : `inset(0 ${Math.max(0, Math.round(creaseAt(amount) * strips) / strips) * 100}% 0 0)`
                  : forward
                    ? "inset(0 0 0 50%)"
                    : "inset(0 50% 0 0)",
              }}
            >
              <Spread index={other} />
            </div>
            <div
              className="sheet"
              inert
              style={{
                opacity: lift * 0.42,
                background: single
                  ? `linear-gradient(${forward ? 90 : -90}deg,transparent ${(1 - amount) * 100 - 15}%,#11162b ${(1 - amount) * 100}%,transparent ${(1 - amount) * 100 + 25}%)`
                  : "linear-gradient(90deg, transparent 10%,#15152c 50%,transparent 90%)",
              }}
            />
            <Curl index={index} other={other} amount={amount} single={single} />
          </>
        )}
      </div>{" "}
      <p className="turn-tip">
        Faites glisser la page pour feuilleter les projets.
      </p>
      <div className="reader">
        <button disabled={!index} onClick={() => settle(-1)}>
          Précédent
        </button>
        <span aria-live="polite">
          {index + 1} / {PROJECTS.length}
          <span className="sr-only"> {PROJECTS[index].shortTitle}</span>
        </span>
        <button
          disabled={index === PROJECTS.length - 1}
          onClick={() => settle(1)}
        >
          Suivant
        </button>
      </div>
    </div>
  );
}
