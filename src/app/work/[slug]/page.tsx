import { type Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import React from "react";
import ProjectCover from "@/components/ProjectCover";
import {
  getProject,
  projects,
  type CapacityPoint,
  type Project,
} from "@/content/projects";
import Section from "../../(home)/Section";

interface Params {
  params: { slug: string };
}

export const dynamicParams = false;

export function generateStaticParams(): Array<{ slug: string }> {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const project = getProject(params.slug);
  if (project === undefined) return {};
  return {
    title: `${project.title} - Pranit Patil`,
    description: project.desc,
  };
}

const stagger = (i: number): React.CSSProperties => {
  const style: Record<string, number> = { "--i": i };
  return style;
};

const STACK_TONE: Record<string, string> = {
  Node: "bg-ink",
  Bun: "bg-primary",
  Python: "bg-secondary/60",
};

const CapacityChart = ({ data }: { data: CapacityPoint[] }): JSX.Element => {
  const max = Math.max(...data.map((d) => d.vus));
  const fmt = new Intl.NumberFormat("en-US");
  return (
    <figure className="reveal">
      <ul className="space-y-3">
        {data.map((d, i) => (
          <li
            key={d.label}
            className="grid grid-cols-[minmax(0,11rem)_1fr] items-center gap-4 text-sm md:grid-cols-[13rem_1fr]"
          >
            <span className="truncate text-secondary">{d.label}</span>
            <span className="flex items-center gap-3">
              <span
                className={`cap-bar block h-2.5 rounded-full ${
                  STACK_TONE[d.stack] ?? "bg-ink"
                }`}
                style={{
                  ...stagger(i),
                  width: `${Math.max(1.5, (d.vus / max) * 100) * 0.82}%`,
                }}
              />
              <span className="font-mono text-xs text-ink">
                {fmt.format(d.vus)}
              </span>
            </span>
          </li>
        ))}
      </ul>
      <figcaption className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-secondary">
        <span>Highest passing concurrent users per configuration</span>
        {Object.entries(STACK_TONE).map(([stack, tone]) => (
          <span key={stack} className="inline-flex items-center gap-2">
            <span className={`inline-block h-2 w-2 rounded-full ${tone}`} />
            {stack}
          </span>
        ))}
      </figcaption>
    </figure>
  );
};

const Next = ({ project }: { project: Project }): JSX.Element => {
  const i = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(i + 1) % projects.length];
  return (
    <Link
      href={`/work/${next.slug}`}
      className="reveal group mt-28 grid items-center gap-6 border-t border-line pt-10 text-ink md:mt-40 md:grid-cols-[1fr_280px]"
    >
      <span>
        <span className="font-mono text-xs uppercase tracking-[0.14em] text-secondary">
          Next project
        </span>
        <span className="mt-3 flex items-center gap-3 text-3xl font-medium tracking-tight md:text-5xl">
          {next.title}
          <span
            aria-hidden
            className="transition-transform duration-300 ease-out hoverable:group-hover:translate-x-2"
          >
            →
          </span>
        </span>
        <span className="mt-2 block text-secondary">{next.desc}</span>
      </span>
      <span className="relative block aspect-[16/10] overflow-hidden rounded-lg transition-transform duration-500 ease-out hoverable:group-hover:-rotate-1 hoverable:group-hover:scale-[1.02]">
        <ProjectCover motif={next.motif} label={next.kind} />
      </span>
    </Link>
  );
};

const ProjectPage = ({ params }: Params): JSX.Element => {
  const project = getProject(params.slug);
  if (project === undefined) notFound();

  return (
    <main className="mx-auto max-w-5xl px-5 pb-10 md:px-8">
      <header className="pt-6 md:pt-[6vh]">
        <Link
          href="/#work"
          className="rise group inline-flex items-center gap-2 text-sm text-secondary transition-colors duration-200 hover:text-ink"
          style={stagger(0)}
        >
          <span
            aria-hidden
            className="transition-transform duration-200 ease-out hoverable:group-hover:-translate-x-1"
          >
            ←
          </span>
          All work
        </Link>
        <p
          className="rise mt-10 font-mono text-xs uppercase tracking-[0.14em] text-secondary"
          style={stagger(1)}
        >
          <span className="text-primary">{project.kind}</span> ·{" "}
          {project.date}
        </p>
        <h1
          className="rise mt-4 text-[clamp(2.5rem,7vw,5rem)] font-semibold leading-[1.04] tracking-[-0.035em]"
          style={stagger(2)}
        >
          {project.title}
        </h1>
        <p
          className="rise mt-5 max-w-2xl text-lg leading-relaxed text-secondary md:text-xl"
          style={stagger(3)}
        >
          {project.desc}.
        </p>
        <div
          className="rise mt-7 flex flex-wrap gap-x-8 gap-y-3 text-[15px]"
          style={stagger(4)}
        >
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 font-medium text-ink"
            >
              {link.label}
              <span
                aria-hidden
                className="transition-transform duration-200 ease-out hoverable:group-hover:-translate-y-0.5 hoverable:group-hover:translate-x-0.5"
              >
                ↗
              </span>
            </a>
          ))}
        </div>
      </header>

      <div
        className="rise relative mt-12 aspect-[16/9] overflow-hidden rounded-xl md:mt-16"
        style={stagger(5)}
      >
        <ProjectCover motif={project.motif} label={project.kind} />
      </div>

      <Section id="problem" index="01" label="The problem">
        <p className="reveal max-w-2xl text-xl leading-relaxed text-ink md:text-2xl md:leading-relaxed">
          {project.problem}
        </p>
      </Section>

      <Section id="built" index="02" label="What I built">
        <ol className="border-t border-line">
          {project.built.map((line, i) => (
            <li
              key={line}
              className="reveal grid grid-cols-[2rem_1fr] gap-4 border-b border-line py-6 md:grid-cols-[3rem_1fr]"
            >
              <span className="font-mono text-xs leading-7 text-secondary">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="max-w-2xl text-[17px] leading-relaxed">{line}</p>
            </li>
          ))}
        </ol>
        <ul className="reveal mt-8 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-line px-3 py-1 font-mono text-xs text-secondary"
            >
              {tech}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="outcome" index="03" label="Outcome">
        <p className="reveal max-w-2xl text-xl leading-relaxed text-ink md:text-2xl md:leading-relaxed">
          {project.outcome}
        </p>
        {project.capacity !== undefined && (
          <div className="mt-12">
            <CapacityChart data={project.capacity} />
          </div>
        )}
        {project.findings !== undefined && (
          <ul className="mt-12 border-t border-line">
            {project.findings.map((f) => (
              <li
                key={f}
                className="reveal border-b border-line py-5 text-[17px] leading-relaxed text-secondary"
              >
                {f}
              </li>
            ))}
          </ul>
        )}
      </Section>

      <Next project={project} />
    </main>
  );
};

export default ProjectPage;
