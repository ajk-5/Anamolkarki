import Link from "next/link";
import styles from "./Games.module.css";

export const metadata = {
  title: "Salle de jeux",
  description: "Jouez à 2048, Tetris et MetroTrade dans votre navigateur.",
  alternates: { canonical: "/games" },
};

const games = [
  [
    "2048_game_online",
    "2048",
    "Logique",
    "Fusionnez les nombres pour atteindre 2048.",
  ],
  [
    "tetris",
    "Tetris",
    "Réflexes",
    "Complétez les lignes avant que les blocs ne s’empilent.",
  ],
  [
    "metrotrade",
    "MetroTrade",
    "Stratégie",
    "Achetez des propriétés et négociez avec vos adversaires.",
  ],
];

function Artwork({ index }: { index: number }) {
  return (
    <svg
      viewBox="0 0 320 190"
      aria-hidden="true"
      stroke="#181820"
      strokeWidth="3"
      strokeLinejoin="round"
    >
      <path
        d="M47 48q0 15 15 15-15 0-15 15 0-15-15-15 15 0 15-15ZM264 116q0 16 16 16-16 0-16 16 0-16-16-16 16 0 16-16Z"
        fill="#fff"
      />
      {index === 0 ? (
        [2, 4, 8].map((n, i) => (
          <g
            key={n}
            transform={`translate(${67 + i * 55} ${i === 1 ? 36 : 72}) rotate(${(i - 1) * 12} 38 38)`}
          >
            <rect y="6" width="72" height="72" rx="12" fill="#181820" />
            <rect
              width="72"
              height="72"
              rx="12"
              fill={["#fffdf5", "#ffadd3", "#354cff"][i]}
            />
            <text
              x="36"
              y="54"
              textAnchor="middle"
              fontFamily="Arial"
              fontSize="50"
              fontWeight="bold"
              fill={i === 2 ? "white" : "#181820"}
              stroke="none"
            >
              {n}
            </text>
          </g>
        ))
      ) : index === 1 ? (
        <g transform="translate(82 18) rotate(-8 80 80)">
          {["  A  ", " AAA ", "B  CC", "BBCCD", "B DDD"].map((line, y) =>
            line.split("").map((c, x) =>
              c === " " ? null : (
                <g key={x + y * 5} transform={`translate(${x * 31} ${y * 31})`}>
                  <rect
                    width="31"
                    height="31"
                    rx="5"
                    fill={
                      ["#ffdb53", "#354cff", "#9cedca", "#fffdf5"][
                        "ABCD".indexOf(c)
                      ]
                    }
                  />
                  <path d="M6 17V6h17" fill="none" stroke="#fff9" />
                </g>
              ),
            ),
          )}
        </g>
      ) : (
        <g>
          {[0, 1, 2].map((i) => (
            <g
              key={i}
              transform={`translate(${80 + i * 54} ${i === 1 ? 30 : 70})`}
            >
              <rect
                width="54"
                height={i === 1 ? 120 : 80}
                fill={["#ffadd3", "#354cff", "#ffdb53"][i]}
              />
              <path d="M0 0l13 -11h54L54 0z" fill="#fff" />
              <path
                d={`M54 0l13 -11v${i === 1 ? 120 : 80}l-13 11Z`}
                fill="#b9abff"
              />
              {Array.from({ length: i === 1 ? 8 : 4 }, (_, j) => (
                <rect
                  key={j}
                  x={10 + 21 * (j % 2)}
                  y={12 + 21 * Math.floor(j / 2)}
                  width="12"
                  height="12"
                  fill="#fff"
                />
              ))}
              <path
                d={i === 1 ? "M18 120v-20h18v20" : "M18 80V60h18v20"}
                fill="#181820"
              />
            </g>
          ))}
          <path d="M61 151h210m-174 10h38m8 0h19" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}

export default function GamesPage() {
  return (
    <main className="wrap folio">
      <h1>
        Salle de <span style={{ color: "var(--blue)" }}>jeux</span>
        <span>.</span>
      </h1>
      <div className={styles.list}>
        {games.map(([path, name, genre, desc], i) => (
          <Link key={path} href={"/games/" + path} className={styles.game}>
            <div className="bar">
              <span aria-hidden="true">● ● ●</span>
              {genre}
              <span>0{i + 1}</span>
            </div>
            <Artwork index={i} />
            <div className={styles.caption}>
              <h2>{name}</h2>
              <p>{desc}</p>
              <strong>Jouer ↗</strong>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
