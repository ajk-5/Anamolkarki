import ProjectGrid from "@/components/ProjectGrid";
export default function ProjectsPage() {
  return (
    <main className="wrap folio">
      <h1>
        Mes projets<span>.</span>
      </h1>
      <ProjectGrid all />
    </main>
  );
}
