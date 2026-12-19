"use client";
import { useState } from "react";

export default function Computer() {
  const [face, set] = useState(0);
  return (
    <button
      className="computer"
      aria-label="Changer l’expression de l’ordinateur"
      onClick={() => set((face + 1) % 3)}
    >
      <svg
        viewBox="0 0 520 425"
        fill="#fff6d8"
        stroke="#181820"
        strokeWidth="4"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="lines"
            width="6"
            height="6"
            patternUnits="userSpaceOnUse"
          >
            <path d="M0 0h6" stroke="white" opacity=".14" strokeWidth="2" />
          </pattern>
          <pattern id="dots" width="5" height="5" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" stroke="none" fill="#443957" />
          </pattern>
          <path
            id="spark"
            d="M0 -24Q3 -3 20 0Q3 3 0 24Q-3 3 -20 0Q-3 -3 0 -24Z"
          />
        </defs>
        <ellipse
          cx="273"
          cy="364"
          rx="211"
          ry="26"
          fill="url(#dots)"
          stroke="none"
        />
        <use href="#spark" transform="translate(78 131)" fill="#ffda38" />
        <use
          href="#spark"
          transform="translate(461 203) scale(.8)"
          fill="#ff8dca"
        />
        <use
          href="#spark"
          transform="translate(150 34) scale(.62)"
          fill="#3458ff"
        />
        <path
          fill="none"
          d="M373 289C510 264 352 341 421 347M146 293C16 301 94 352 136 355"
        />
        <path d="M114 276l68 -27h217v51l-50 29H114Z" fill="#b5a4ce" />
        <rect x="114" y="276" width="235" height="53" rx="6" />
        <path d="M132 298h55m-55 9h55m74 -4h67" strokeWidth="6" />
        <rect x="213" y="296" width="19" height="13" fill="#69eda8" />
        <path d="M147 276v-24h191v24" fill="#bfafd3" />
        <path
          d="M127 77l55 -24q10 -4 23 -4h173q26 0 26 26v136q0 17 -16 25l-55 25Z"
          fill="#bbaad2"
        />
        <path
          d="M127 77l55 -24q10 -4 23 -4h173q12 0 19 8l-57 26Z"
          fill="#fffdf3"
        />
        <path d="M351 97l53 -24v138q0 17 -16 25l-37 17Z" fill="url(#dots)" />
        <rect x="114" y="73" width="240" height="190" rx="24" />
        <path
          fill="#fff"
          stroke="#7995b9"
          strokeWidth="1.5"
          d="M121 81Q121 69 143 68Q157 56 185 61Q207 48 231 63Q273 54 291 68Q329 60 345 81Q325 76 317 80T289 80Q274 76 266 82Q262 91 257 82Q247 77 218 82Q200 86 180 81T145 82Q131 85 121 81Z"
        />
        <rect x="132" y="91" width="204" height="143" rx="23" fill="#b4a5c5" />
        <rect
          x="139"
          y="98"
          width="191"
          height="130"
          rx="20"
          fill={["#3457ff", "#ff83bb", "#48dca4"][face]}
        />
        <rect
          x="140"
          y="99"
          width="189"
          height="128"
          rx="19"
          stroke="none"
          fill="url(#lines)"
        />
        <g fill="#fff" stroke="none">
          {face === 0 ? (
            <>
              <path className="eyes" d="M196 131h14v32h-14zm63 0h14v32h-14z" />
              <path d="M201 177h10v9h47v-9h10v12h-10v7h-47v-7h-10z" />
            </>
          ) : (
            <text
              x="235"
              y="181"
              textAnchor="middle"
              fontFamily="monospace"
              fontWeight="bold"
              fontSize="56"
            >
              {face === 1 ? "♥‿♥" : "</>"}
            </text>
          )}
        </g>
        <path d="M169 167h20m90 0h20" stroke="#ff9ec5" strokeWidth="9" />
        <path d="M142 248h22m139 0h23" strokeWidth="6" />
        <path d="M119 339h218l24 40v12H84v-12Z" fill="#b4a5c5" />
        <path d="M119 339h218l24 40H84Z" />
        {Array.from({ length: 3 }, (_, i) => (
          <path
            key={i}
            d={`M${122 - i * 7} ${348 + i * 10}h${201 + i * 14}`}
            strokeDasharray="12 5"
            strokeWidth="6"
          />
        ))}
        <path d="M167 368h99" strokeWidth="7" />
        <path
          d="M399 345q24 -12 40 4l16 21q6 19 -23 20h-21q-12 0 -12 -10Z"
          fill="#baacd2"
        />
        <path d="M399 345q24 -12 40 4l12 15q6 14 -20 15h-32ZM420 342l7 14m-27 4l43 -5" />
        <g transform="translate(388 93) rotate(10)">
          <path
            fill="#ffdd38"
            d="M0 -61l13 17 20 -9 2 22 22 1 -11 21 18 12 -20 11 8 21 -22 -2 -5 22 -19 -12 -14 18 -11 -20 -21 7 3 -23 -21 -6 15 -17 -16 -16 22 -7 -4 -21 21 6Z"
          />
          <path
            strokeLinecap="round"
            strokeWidth="6"
            d="M-14 -15v13m26 -13v13"
          />
          <path d="M-22 8q21 30 43 0" fill="none" />
        </g>
        <path fill="#fff" d="M52 208l51 34 -23 3 12 23 -13 7 -12 -24 -15 17Z" />
      </svg>
    </button>
  );
}
