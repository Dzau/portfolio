import { ProjectCard } from "./ProjectCard";
import { getFeatured } from "@/lib/projects";

export function BentoGrid() {
  const featured = getFeatured();
  const large = featured.find((p) => p.featured === "large");
  const standards = featured.filter((p) => p.featured !== "large");

  return (
    <section id="work" className="px-6 py-16 sm:py-24 md:py-32">
      <div className="max-w-[1200px] mx-auto">
        <header className="flex items-baseline justify-between mb-12">
          <h2 className="font-serif text-3xl sm:text-4xl text-text">
            Featured work
          </h2>
          <p className="font-mono text-[11px] tracking-[0.08em] uppercase text-text-faint">
            5 of {featured.length + 3} projects
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {large && (
            <div className="lg:col-span-2">
              <ProjectCard project={large} variant="large" />
            </div>
          )}
          {standards.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
