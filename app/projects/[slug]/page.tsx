import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CaseStudyHeader } from "@/components/CaseStudyHeader";
import { Footer } from "@/components/Footer";
import { CommandPalette } from "@/components/CommandPalette";
import { getCaseStudies, getProject } from "@/lib/projects";

export function generateStaticParams() {
  return getCaseStudies().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.oneLine,
    openGraph: {
      title: `${project.title} — Drew Zauel`,
      description: project.oneLine,
    },
  };
}

export default async function ProjectPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project || !project.hasCaseStudy) {
    notFound();
  }

  let MDXContent: React.ComponentType;
  try {
    const mod = await import(`@/content/projects/${slug}.mdx`);
    MDXContent = mod.default;
  } catch {
    notFound();
  }

  return (
    <>
      <main className="flex-1">
        <CaseStudyHeader project={project} />
        <article className="px-6 py-12 sm:py-20">
          <div className="max-w-[760px] mx-auto">
            <MDXContent />
          </div>
        </article>
      </main>
      <Footer />
      <CommandPalette />
    </>
  );
}
