"use client";
import { useState, useEffect } from "react";
import { PROJECTS } from "@/lib/projects";
export default function ProjectGrid({ all = false }: { all?: boolean }) {
  const [term, set] = useState("");
  useEffect(() => {
    if (!all) return;
    function reveal() {
      const target = document.getElementById(location.hash.slice(1));
      if (target instanceof HTMLDetailsElement) {
        target.open = true;
        target.scrollIntoView();
      }
    }
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, [all]);
  const matches = PROJECTS.map((p, i) => ({ ...p, i }))
    .slice(0, all ? undefined : 6)
    .filter((p) =>
      [p.title, ...p.stack]
        .join(" ")
        .toLowerCase()
        .includes(term.trim().toLowerCase()),
    );
  return (
    <>
      {all && (
        <input
          className="search"
          type="search"
          value={term}
          onChange={(e) => set(e.target.value)}
          aria-label="Rechercher un projet ou une technologie"
          placeholder="Rechercher un projet ou une technologie…"
        />
      )}
      {!matches.length && <p role="status">Aucun projet trouvé.</p>}
      <div className="cards">
        {matches.map(({ i, ...p }) => {
          const cover = (
            <>
              <div className="bar">
                <span>● ● ●</span> projet_{String(i + 1).padStart(2, "0")}{" "}
                <b>{all ? "+" : "↗"}</b>
              </div>
              <div className="cover">
                <h3>{p.shortTitle}</h3>
                <p>{p.title.split(" — ").slice(1).join(" — ")}</p>
              </div>
            </>
          );
          return (
            <article
              key={i}
              style={{
                background: [
                  "#b9abff",
                  "#ffdb53",
                  "#ffadd3",
                  "#9cedca",
                  "#a8d9ff",
                  "#ffae82",
                ][i % 6],
              }}
            >
              {all ? (
                <details
                  id={"detail-" + i}
                  onToggle={(e) => {
                    if (e.currentTarget.open)
                      e.currentTarget.scrollIntoView({ block: "nearest" });
                  }}
                >
                  <summary>{cover}</summary>
                  <div className="info">
                    <strong>
                      {p.role} · {p.period}
                    </strong>
                    <ul>
                      {p.description.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                    {p.stack.join(" · ")}
                    {p.caseStudyHref && (
                      <a href={p.caseStudyHref}>Étude de cas ↗</a>
                    )}
                    {p.liveUrl && <a href={p.liveUrl}>Voir le projet ↗</a>}
                  </div>
                </details>
              ) : (
                <a href={"/projects#detail-" + i}>{cover}</a>
              )}
            </article>
          );
        })}
      </div>
    </>
  );
}
