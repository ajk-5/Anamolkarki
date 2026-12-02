"use client";

import Link from "next/link";
import { MotionDiv } from "@/components/MotionDiv";

import { qualifications, skills, languages, experiences } from "./resumeData";

const mapBarRoleToAutoEntrepreneur = (value: string) => {
  const lower = value.trim().toLowerCase();
  if (lower === "barman") return "Auto-entrepreneur";
  if (lower === "barman mixologue") return "Auto-entrepreneur (mixologie)";
  if (lower === "barman cocktail") return "Auto-entrepreneur (cocktails)";
  return value;
};

export default function BarPortfolio() {
  return (
    <main className="portfolio-page">
      <div className="portfolio-frame">
      <div className="portfolio-panel portfolio-content flex min-w-0 flex-col gap-6 p-3 sm:gap-8 sm:p-5">
        {/* Hero */}
        <section id="intro" className="portfolio-panel portfolio-content relative overflow-hidden p-5 sm:p-7">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(140,201,240,0.16),transparent_45%),radial-gradient(circle_at_80%_20%,rgba(239,168,176,0.12),transparent_40%)]" />
          <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-3">
              <div className="portfolio-kicker">
                Auto-entrepreneur
                <span className="h-2 w-2 rounded-full bg-sky-200 shadow-[0_0_16px_rgba(140,201,240,0.7)]" />
              </div>
              <h1 className="portfolio-heading">
                Auto-entrepreneur
              </h1>
            </div>
          </div>
        </section>

        {/* Qualifications */}
        <section id="qualifications" className="space-y-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-600">Profil</p>
              <h2 className="text-2xl font-extrabold sm:text-3xl">Qualifications</h2>
              <p className="text-sm text-slate-700">Polyvalence : bar, salle, cocktails, café, service plateau.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            {qualifications.map((q) => (
              <MotionDiv
                key={q}
                className="rounded-full border border-slate-900/15 bg-white/70 px-4 py-2 text-sm font-semibold text-slate-800 shadow-[0_8px_20px_rgba(15,23,42,0.10)]"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
              >
                {mapBarRoleToAutoEntrepreneur(q)}
              </MotionDiv>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="space-y-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-600">Compétences</p>
              <h2 className="text-2xl font-extrabold sm:text-3xl">Techniques & service</h2>
              <p className="text-sm text-slate-700">Cocktails, gestion de flux, service client, hygiène et sécurité.</p>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((s) => (
              <MotionDiv
                key={s}
                className="portfolio-surface portfolio-content p-4 text-sm text-slate-800"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
              >
                {s}
              </MotionDiv>
            ))}
          </div>
        </section>

        {/* Languages */}
        <section id="languages" className="space-y-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-600">Langues</p>
              <h2 className="text-2xl font-extrabold sm:text-3xl">Communication</h2>
              <p className="text-sm text-slate-700">À l’aise avec des équipes et des clients internationaux.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            {languages.map((l) => (
              <span key={l} className="rounded-full border border-slate-900/15 bg-white/70 px-4 py-2 text-sm font-semibold text-slate-800">
                {l}
              </span>
            ))}
          </div>
        </section>

        {/* Experiences */}
        <section id="experiences" className="space-y-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-600">Expériences</p>
              <h2 className="text-2xl font-extrabold sm:text-3xl">Établissements servis</h2>
              <p className="text-sm text-slate-700">Événementiel, brasseries, restaurants gastronomiques, bars et clubs.</p>
            </div>
            <div className="rounded-full border border-slate-900/10 bg-white/70 px-3 py-2 text-xs text-slate-800">
              {experiences.length} missions répertoriées
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {experiences.map((exp, index) => (
              <MotionDiv
                key={`${exp.establishment}-${index}`}
                className="portfolio-surface portfolio-content p-4"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
              >
                <h3 className="text-lg font-semibold text-slate-950">
                  {mapBarRoleToAutoEntrepreneur(exp.role)} · {exp.establishment}
                </h3>
                <p className="text-sm text-slate-700">{exp.type}</p>
                <p className="text-sm text-slate-600">{exp.location}</p>
                <p className="text-sm text-slate-600">
                  {exp.period}
                  {exp.contract ? ` (${exp.contract})` : ""}
                </p>
              </MotionDiv>
            ))}
          </div>
        </section>

        {/* Gallery CTA */}
        <section className="portfolio-surface portfolio-content p-6 sm:p-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-slate-600">Galerie dédiée</div>
            <h4 className="text-xl font-bold text-slate-950">Techniques, outils et verrerie</h4>
            <p className="text-sm text-slate-700">Consultez la page galerie pour les micro-animations détaillées.</p>
          </div>
          <Link
            href="/Bar/gallery"
            className="portfolio-action"
          >
            Ouvrir la galerie
          </Link>
        </section>
      </div>
      </div>
    </main>
  );
}
