import Link from "next/link";
import { PROJECTS } from "@/lib/projects";
import Computer from "@/components/Computer";
import Chimes from "@/components/Chimes";
import Magazine from "@/components/Magazine";
import Snow from "@/components/Snow";
import "./winter.css";
interface Experience {
  title: string;
  location: string;
  period: string;
  description: string[];
}
interface Education {
  title: string;
  institution: string;
  institutionUrl?: string;
  period: string;
  description: string[];
}
interface Skill {
  name: string;
  icon: string;
  description: string;
}
interface Skills {
  soft: Skill[];
}

/* ------------------ DATA ------------------ */

const experiences: Experience[] = [
  {
    title: "AUTO-ENTREPRENEUR – PRESTATIONS DE SERVICES",
    location: "",
    period: "Depuis 2024",
    description: [
      "Gestion autonome des missions et organisation des prestations.",
      "Relation client, facturation et suivi administratif.",
    ],
  },
];

const education: Education[] = [
  {
    title: "BACHELOR INFORMATIQUE (BAC+3 WEB & AI)",
    institution: "EFREI",
    institutionUrl: "https://www.efrei.fr/",
    period: "(2026 - PRESENT)",
    description: [
      "Bachelor en Ingenierie Logicielle",
      "Parcours Web et Intelligence Artificielle",
    ],
  },
  {
    title: "BACHELOR INFORMATIQUE",
    institution: "École d'ingénieur ESIEA Paris",
    period: "(2023 - 2026)",
    description: [
      "Bachelor en Ingénierie Logicielle",
      "Deux premières années validées (Bac+2).",
    ],
  },
  {
    title: "10+2 (ÉQUIVALENT BAC)",
    institution: "Nobel Academy, Kathmandu, Népal",
    period: "(2016 - 2019)",
    description: [
      "Études secondaires",
      "Spécialisation en sciences, mathématiques et informatique",
    ],
  },
];

const skills: Skills = {
  soft: [
    {
      name: "RÉSOLUTION DE PROBLÈMES",
      icon: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='#164e63' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16z'/><path d='M12 14l4-4'/><path d='M12 14l-4-4'/></svg>",
      description:
        "Quand une fonctionnalité ne marche pas, je commence par reproduire le problème. Je vérifie ensuite ce que l’interface envoie à l’API et ce que la base de données renvoie.",
    },
    {
      name: "COMMUNICATION",
      icon: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='#164e63' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z'/></svg>",
      description:
        "Le népalais est ma langue maternelle. Je travaille aussi en français (B2) et en anglais (875/990 au TOEIC).",
    },
    {
      name: "ADAPTABILITÉ",
      icon: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='#164e63' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M4 4h16v16H4z'/><path d='M9 9l6 6'/><path d='M15 9l-6 6'/></svg>",
      description:
        "Depuis mon arrivée en France en 2020, j’ai appris à étudier en français et à trouver ma place dans de nouvelles équipes.",
    },
    {
      name: "TRAVAIL D'ÉQUIPE",
      icon: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='#164e63' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2'/><circle cx='9' cy='7' r='4'/><path d='M23 21v-2a4 4 0 0 0-3-3.87'/><path d='M16 3.13a4 4 0 0 1 0 7.75'/></svg>",
      description:
        "Mes projets en équipe m’ont appris à découper le travail en tâches et à signaler les difficultés assez tôt pour qu’on puisse les résoudre ensemble.",
    },
    {
      name: "GESTION DU TEMPS",
      icon: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='#164e63' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><circle cx='12' cy='12' r='10'/><polyline points='12 6 12 12 16 14'/></svg>",
      description:
        "En parallèle de mes études, je gère mes missions en indépendant, les échanges avec mes clients et la facturation.",
    },
  ],
};

/* ---------- UNIFORM SVG BADGE GENERATOR ---------- */

const badgeSVG = (label: string, bg = "#0ea5a4", fg = "#0b1324") => {
  // uniform 56×56 viewbox with rounded rect + centered text
  return `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 58 58" role="img" aria-label="${label}">
    <rect x="1" y="1" width="54" height="54" rx="12" fill="${bg}" stroke="#0b1324" stroke-width="2"/>
    <text x="50%" y="52%" text-anchor="middle" dominant-baseline="middle" font-family="Space Grotesk, system-ui, Arial" font-size="16" font-weight="700" fill="${fg}">
      ${label}
    </text>
  </svg>`;
};

type TechItem = { name: string; subtitle: string; icon: string };

// Derived from your codebase (intro + projects + tools mentioned)
const TECH = {
  languages: [
    {
      name: "C#",
      subtitle: "Langage",
      icon: badgeSVG("C#", "#a78bfa", "#0b1324"),
    },
    {
      name: "PHP",
      subtitle: "Langage",
      icon: badgeSVG("PHP", "#6366f1", "#ffffff"),
    },
    {
      name: "JavaScript",
      subtitle: "Langage",
      icon: badgeSVG("JS", "#f7df1e", "#1f2937"),
    },
    {
      name: "TypeScript",
      subtitle: "Langage",
      icon: badgeSVG("TS", "#3b82f6", "#ffffff"),
    },
    {
      name: "Python",
      subtitle: "Langage",
      icon: badgeSVG("PY", "#eab308", "#1f2937"),
    },
    {
      name: "Java",
      subtitle: "Langage",
      icon: badgeSVG("JAVA", "#f97316", "#1f2937"),
    },
    {
      name: "Bash",
      subtitle: "Langage",
      icon: badgeSVG("BASH", "#94a3b8", "#0b1324"),
    },
    {
      name: "HTML",
      subtitle: "Langage",
      icon: badgeSVG("HTML", "#fb923c", "#1f2937"),
    },
    {
      name: "CSS",
      subtitle: "Langage",
      icon: badgeSVG("CSS", "#60a5fa", "#0b1324"),
    },
    {
      name: "Kotlin",
      subtitle: "Langage",
      icon: badgeSVG("KT", "#10b981", "#0b1324"),
    },
  ] as TechItem[],

  frameworks: [
    {
      name: "FastAPI",
      subtitle: "API Python",
      icon: badgeSVG("API", "#99f6e4", "#0b1324"),
    },
    {
      name: "YOLO",
      subtitle: "Vision par ordinateur",
      icon: badgeSVG("YOLO", "#93c5fd", "#0b1324"),
    },
    {
      name: "OpenCV",
      subtitle: "Vision par ordinateur",
      icon: badgeSVG("CV", "#86efac", "#0b1324"),
    },
    {
      name: "PyTorch",
      subtitle: "Intelligence artificielle",
      icon: badgeSVG("PT", "#fdba74", "#0b1324"),
    },
    {
      name: "React",
      subtitle: "Framework",
      icon: badgeSVG("React", "#a7f3d0", "#065f46"),
    },
    {
      name: "React Native",
      subtitle: "Framework",
      icon: badgeSVG("RN", "#a7f3d0", "#065f46"),
    },
    {
      name: "Next.js",
      subtitle: "Framework",
      icon: badgeSVG("Next", "#e5e7eb", "#111827"),
    },
    {
      name: "ASP.NET",
      subtitle: "Framework",
      icon: badgeSVG("ASP.NET", "#c4b5fd", "#0b1324"),
    },
    {
      name: "Django",
      subtitle: "Framework",
      icon: badgeSVG("Django", "#facc15", "#0f172a"),
    },
    {
      name: "Spring Boot",
      subtitle: "Framework Java",
      icon: badgeSVG("Spring", "#86efac", "#065f46"),
    },
    {
      name: "Symfony",
      subtitle: "Framework PHP",
      icon: badgeSVG("Symfony", "#111827", "#ffffff"),
    },
    {
      name: "WPF",
      subtitle: "Framework",
      icon: badgeSVG("WPF", "#fde68a", "#0b1324"),
    },
    {
      name: "Entity Framework",
      subtitle: "ORM",
      icon: badgeSVG("EF", "#86efac", "#065f46"),
    },
    {
      name: "Leaflet.js",
      subtitle: "Lib map",
      icon: badgeSVG("Leaflet", "#bbf7d0", "#065f46"),
    },
    {
      name: "OpenStreetMap",
      subtitle: "Données",
      icon: badgeSVG("OSM", "#bfdbfe", "#0b1324"),
    },
    {
      name: "Nunjucks",
      subtitle: "Template",
      icon: badgeSVG("NJK", "#fbcfe8", "#0b1324"),
    },
    {
      name: "Unity",
      subtitle: "Moteur",
      icon: badgeSVG("Unity", "#d1d5db", "#111827"),
    },
  ] as TechItem[],

  databases: [
    {
      name: "MySQL",
      subtitle: "Base de données",
      icon: badgeSVG("MySQL", "#60a5fa", "#0b1324"),
    },
    {
      name: "PostgreSQL",
      subtitle: "Base de données",
      icon: badgeSVG("Postgres", "#38bdf8", "#0b1324"),
    },
    {
      name: "PostGIS",
      subtitle: "Extension SIG",
      icon: badgeSVG("PostGIS", "#34d399", "#0b1324"),
    },
    {
      name: "Redis",
      subtitle: "Base de données en mémoire",
      icon: badgeSVG("Redis", "#f87171", "#0b1324"),
    },
  ] as TechItem[],

  os: [
    {
      name: "Linux",
      subtitle: "OS",
      icon: badgeSVG("Linux", "#22c55e", "#0b1324"),
    },
  ] as TechItem[],

  tools: [
    {
      name: "Gemini",
      subtitle: "IA générative",
      icon: badgeSVG("AI", "#bfdbfe", "#0b1324"),
    },
    {
      name: "MCP",
      subtitle: "Agents IA",
      icon: badgeSVG("MCP", "#c4b5fd", "#0b1324"),
    },
    {
      name: "Docker",
      subtitle: "Outil",
      icon: badgeSVG("Docker", "#93c5fd", "#0b1324"),
    },
    {
      name: "GitHub",
      subtitle: "Outil",
      icon: badgeSVG("GitHub", "#e5e7eb", "#111827"),
    },
    {
      name: "GitLab",
      subtitle: "Outil",
      icon: badgeSVG("GitLab", "#fca5a5", "#111827"),
    },
    {
      name: "Jira",
      subtitle: "Outil",
      icon: badgeSVG("Jira", "#93c5fd", "#0b1324"),
    },
    {
      name: "Trello",
      subtitle: "Outil",
      icon: badgeSVG("Trello", "#bfdbfe", "#0b1324"),
    },
    {
      name: "Postman",
      subtitle: "Outil",
      icon: badgeSVG("Postman", "#fdba74", "#0b1324"),
    },
    {
      name: "Nginx",
      subtitle: "Outil",
      icon: badgeSVG("Nginx", "#86efac", "#065f46"),
    },
    {
      name: "Redis",
      subtitle: "Cache",
      icon: badgeSVG("Redis", "#f87171", "#0b1324"),
    },
    {
      name: "Figma",
      subtitle: "Outil",
      icon: badgeSVG("Figma", "#f5d0fe", "#0b1324"),
    },
    {
      name: "Canva",
      subtitle: "Outil",
      icon: badgeSVG("Canva", "#a7f3d0", "#065f46"),
    },
    {
      name: "Photoshop",
      subtitle: "Outil",
      icon: badgeSVG("Ps", "#c7d2fe", "#0b1324"),
    },
    {
      name: "Suites collaboratives",
      subtitle: "Bureau",
      icon: badgeSVG("Office", "#e2e8f0", "#0b1324"),
    },
    {
      name: "UML",
      subtitle: "Modélisation",
      icon: badgeSVG("UML", "#fde68a", "#0b1324"),
    },
    {
      name: "Arduino",
      subtitle: "HW",
      icon: badgeSVG("Arduino", "#99f6e4", "#0b1324"),
    },
  ] as TechItem[],
};

export default function Home() {
  return (
    <main className="wrap folio snow-home">
      <Snow />
      <div className="instrument">
        <Chimes />
      </div>
      <div>
        <section id="intro">
          <div>
            <p className="place">
              <i /> Paris, France / EFREI
            </p>
            <h1>
              Anamol Jang
              <br />
              <span className="surname">Karki</span>
              <span>.</span>
            </h1>
            <p className="role">Développeur Full Stack &amp; IA</p>
            <p className="bio">
              Je développe des applications web et des outils d’intelligence
              artificielle, de l’interface aux modèles de vision par ordinateur.
            </p>
            <div className="actions">
              <a className="key" href="#projects">
                Mes projets <span>↓</span>
              </a>
              <a className="key" href="/cv/cv_ANAMOL_KARKI.pdf">
                Mon CV
              </a>
            </div>
          </div>
          <Computer />
        </section>
        <section id="projects" className="editorial-section">
          <div className="row">
            <h2>Projets sélectionnés</h2>
            <Link href="/projects">Tous les projets ({PROJECTS.length})</Link>
          </div>
          <Magazine />
        </section>
        <section
          id="about"
          className="editorial-section"
          aria-labelledby="about-title"
        >
          <h2 id="about-title">À propos</h2>
          <div className="mt-6 grid gap-8 lg:grid-cols-[2fr_3fr] lg:gap-16">
            <div>
              <p className="text-xl leading-snug md:text-2xl">
                Je cherche un{" "}
                <strong>stage ou une alternance en développement web</strong> à
                partir de <strong>janvier 2027</strong>.
              </p>
              <p className="mt-4 leading-relaxed">
                Je prépare un bachelor en informatique à l’EFREI (bac +3),
                parcours Web et intelligence artificielle. En alternance, mon
                rythme est de{" "}
                <strong>
                  deux semaines en entreprise et une semaine à l’école
                </strong>
                .
              </p>
              <div className="mt-6 flex flex-wrap gap-6 font-bold underline-offset-4">
                <Link className="underline" href="/contact">
                  Me contacter
                </Link>
                <a className="underline" href="/cv/cv_ANAMOL_KARKI.pdf">
                  Consulter mon CV
                </a>
              </div>
            </div>
            <div className="space-y-4 leading-relaxed">
              <p>
                Ce que j’aime dans le développement, c’est pouvoir suivre une
                fonctionnalité de bout en bout. Sur{" "}
                <Link
                  className="font-bold underline underline-offset-4"
                  href="/90stimes.com"
                >
                  90sTimes
                </Link>
                , j’ai travaillé sur le parcours d’un article, de sa rédaction à
                sa publication. J’ai relié l’interface Next.js à une API REST en
                ASP.NET Core et à une base PostgreSQL.
              </p>
              <p>
                À l’EFREI, mon équipe et moi avons développé{" "}
                <Link
                  className="font-bold underline underline-offset-4"
                  href="/projects#detail-1"
                >
                  NexoraSafeRoad
                </Link>{" "}
                avec React, TypeScript et Python. Quand le système détecte un
                accident potentiel, il présente un extrait vidéo et sa
                localisation pour qu’une personne puisse vérifier l’alerte.
              </p>
              <p>
                J’aimerais rejoindre une équipe où je pourrai développer des
                interfaces, faire évoluer des API et corriger des bugs. J’ai
                aussi envie de progresser en lisant le code des autres et en
                discutant de mes choix lors des revues de code.
              </p>
            </div>
          </div>
        </section>
        <section id="experiences" className="editorial-section">
          <h2>Expérience</h2>
          {experiences.map((e) => (
            <article key={e.title} className="mt-6">
              <h3 className="text-lg font-bold">{e.title}</h3>
              <p>{e.period}</p>
              {e.description.map((d) => (
                <p key={d}>{d}</p>
              ))}
            </article>
          ))}
        </section>
        <section id="education" className="editorial-section">
          <h2>Formation</h2>
          <div className="mt-6 grid gap-8 md:grid-cols-3">
            {education.map((e) => (
              <article key={e.institution}>
                <h3 className="font-bold">{e.institution}</h3>
                <p>{e.title}</p>
                <p className="text-sm">{e.period}</p>
                {e.description.map((d) => (
                  <p key={d} className="text-sm">
                    {d}
                  </p>
                ))}
              </article>
            ))}
          </div>
        </section>
        <section id="skills" className="editorial-section">
          <h2>Compétences</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {skills.soft.map((s) => (
              <article key={s.name}>
                <h3 className="font-bold">{s.name}</h3>
                <p>{s.description}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="stack" className="editorial-section">
          <h2>Stack technique</h2>
          {Object.entries(TECH).map(([key, items]) => (
            <p key={key} className="mt-4 border-b border-slate-300 pb-4">
              {items.map((i) => i.name).join(" / ")}
            </p>
          ))}
        </section>
        <section id="contact" className="editorial-section">
          <h2>Travaillons ensemble.</h2>
          <div className="mt-6 flex flex-wrap gap-6">
            <Link href="/contact">Contact</Link>
            <a href="https://github.com/ajk-5">GitHub</a>
            <a href="https://www.linkedin.com/in/anamoljang/">LinkedIn</a>
            <a href="/cv/cv_ANAMOL_KARKI.pdf" download>
              Télécharger le CV
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
