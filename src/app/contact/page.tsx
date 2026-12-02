"use client";

import { useRef } from "react";
import ContactSection from "@/components/ContactSection";
import PageShell from "@/components/PageShell";

export default function ContactPage() {
  const contactRef = useRef<HTMLDivElement>(null!);

  return (
    <PageShell variant="content">
      <main className="space-y-5">
        <div className="px-3 sm:px-4">
          <span className="portfolio-kicker">Portfolio</span>
          <h1 className="portfolio-heading mt-3">Contact</h1>
        </div>
        <ContactSection contactRef={contactRef} variant="compact" />
      </main>
    </PageShell>
  );
}
