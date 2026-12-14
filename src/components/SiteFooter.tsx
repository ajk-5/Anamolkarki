import Link from "next/link";
export default function SiteFooter() {
  return (
    <footer className="foot">
      <div className="wrap">
        <p>© {new Date().getFullYear()} Anamol Jang Karki</p>
        <nav aria-label="Liens secondaires" className="flex flex-wrap gap-5">
          <a href="https://github.com/ajk-5">GitHub</a>
          <a href="https://www.linkedin.com/in/anamoljang/">LinkedIn</a>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/cookies">Cookies</Link>
          <Link href="/sitemap.xml">Sitemap</Link>
        </nav>
      </div>
    </footer>
  );
}
