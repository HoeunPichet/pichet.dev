import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { getProject, projects } from "@/content/projects";
import { ExternalLink } from "@/components/ui/external-link";
import { MaskLines } from "@/components/layout/chapter";
import { ProjectPoster } from "@/components/ui/project-poster";
import { projectJsonLd } from "@/lib/seo/structured-data";
import { JsonLd } from "@/components/ui/json-ld";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: `${p.name} — case study`,
    description: `${p.tagline} ${p.summary}`.slice(0, 300),
    alternates: { canonical: `/projects/${p.slug}/` },
    openGraph: {
      title: `${p.name} — case study`,
      description: p.tagline,
      url: `/projects/${p.slug}/`,
      type: "article",
    },
  };
}

const kindLabel = {
  personal: "Personal project",
  collaborative: "Team project",
  learning: "Learning build",
} as const;

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const index = projects.findIndex((p) => p.slug === slug);
  const prev = projects[(index - 1 + projects.length) % projects.length]!;
  const next = projects[(index + 1) % projects.length]!;

  return (
    <main id="main" data-choreo="case-study" className="relative z-10 pt-[calc(var(--nav-h)+3rem)]">
      <JsonLd data={projectJsonLd(project)} />
      <article>
        <header className="section-pad">
          <nav aria-label="Breadcrumb" className="meta">
            <ol className="flex flex-wrap gap-2">
              <li>
                <Link
                  href="/#work"
                  className="link-underline hover:text-fg inline-flex items-center gap-2"
                >
                  <ArrowLeft className="size-3.5" aria-hidden /> Selected work
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-fg">
                05.{index + 1}
              </li>
            </ol>
          </nav>
          <h1 className="font-display outline-word text-step-6 mt-10 leading-[0.9]">
            <MaskLines lines={[project.name]} />
          </h1>
          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <p className="text-step-2 leading-tight lg:col-span-7">{project.tagline}</p>
            <dl className="sticker grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 p-5 text-sm lg:col-span-4 lg:col-start-9">
              <dt className="meta">Type</dt>
              <dd>{kindLabel[project.kind]}</dd>
              <dt className="meta">Year</dt>
              <dd>{project.year}</dd>
              <dt className="meta">Status</dt>
              <dd className="capitalize">{project.status}</dd>
              <dt className="meta">Role</dt>
              <dd>{project.role}</dd>
            </dl>
          </div>
        </header>

        <div className="section-pad mt-16 overflow-hidden">
          <div className="sticker overflow-hidden !rounded-[1.75rem]">
            <ProjectPoster project={project} className="aspect-[16/9] w-full" />
          </div>
          <p className="meta text-faint mt-3 tracking-normal normal-case">
            Abstract poster generated for this portfolio. Screenshots are not shown because the app
            needs its own database to run.
          </p>
        </div>

        <div className="section-pad mt-24 grid gap-16 lg:grid-cols-12">
          <aside className="space-y-10 lg:sticky lg:top-[calc(var(--nav-h)+2rem)] lg:col-span-3 lg:self-start">
            <div>
              <h2 className="meta mb-3">Stack</h2>
              <ul className="flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <li key={s} className="chip">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <ExternalLink href={project.repository} className="btn w-full justify-between">
              Repository <ArrowUpRight className="size-4" aria-hidden />
            </ExternalLink>
          </aside>

          <div className="space-y-20 lg:col-span-8 lg:col-start-5">
            <section data-cs-block aria-labelledby="cs-problem">
              <h2 id="cs-problem" className="meta mb-4">
                The problem
              </h2>
              <p className="font-display text-step-2 leading-tight">{project.problem}</p>
            </section>
            <section data-cs-block aria-labelledby="cs-summary">
              <h2 id="cs-summary" className="meta mb-4">
                What it is
              </h2>
              <p className="text-step-1 text-muted leading-relaxed">{project.summary}</p>
            </section>
            <section data-cs-block aria-labelledby="cs-features">
              <h2 id="cs-features" className="meta mb-6">
                Main functionality
              </h2>
              <ul className="grid gap-x-10 sm:grid-cols-2">
                {project.features.map((f) => (
                  <li key={f} className="border-line border-t-2 border-dashed py-3">
                    {f}
                  </li>
                ))}
              </ul>
            </section>
            <section aria-labelledby="cs-decisions">
              <h2 id="cs-decisions" className="meta mb-8">
                Engineering decisions
              </h2>
              <ol className="space-y-14">
                {project.decisions.map((d, i) => (
                  <li key={d.title} data-cs-block className="grid gap-4 sm:grid-cols-[4rem_1fr]">
                    <span className="badge !size-11 !text-base" aria-hidden>
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-step-2 leading-tight">{d.title}</h3>
                      {d.body.map((b) => (
                        <p key={b} className="text-muted mt-3">
                          {b}
                        </p>
                      ))}
                    </div>
                  </li>
                ))}
              </ol>
            </section>
            <section data-cs-block aria-labelledby="cs-lessons">
              <h2 id="cs-lessons" className="meta mb-6">
                Lessons
              </h2>
              <ul className="space-y-5">
                {project.lessons.map((l) => (
                  <li key={l} className="sticker-fill text-step-1 px-5 py-4 leading-snug">
                    {l}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </article>

      <nav
        aria-label="More projects"
        className="section-pad border-line mt-36 grid border-t-2 border-dashed sm:grid-cols-2"
      >
        <Link href={`/projects/${prev.slug}/`} className="group py-10 sm:pr-8">
          <span className="meta inline-flex items-center gap-2">
            <ArrowLeft className="size-3.5" aria-hidden /> Previous
          </span>
          <span className="font-display text-step-3 group-hover:text-accent mt-3 block">
            {prev.name}
          </span>
        </Link>
        <Link
          href={`/projects/${next.slug}/`}
          className="group border-line py-10 text-right sm:border-l sm:pl-8"
        >
          <span className="meta inline-flex items-center gap-2">
            Next <ArrowRight className="size-3.5" aria-hidden />
          </span>
          <span className="font-display text-step-3 group-hover:text-accent mt-3 block">
            {next.name}
          </span>
        </Link>
      </nav>
      <footer className="section-pad meta border-line flex justify-between border-t py-8 tracking-normal normal-case">
        <span>© {new Date().getFullYear()} Hoeun Pichet</span>
        <Link href="/#contact" className="link-underline">
          Get in touch
        </Link>
      </footer>
    </main>
  );
}
