import { type Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import React from "react";
import { getNote, notes } from "@/content/notes";

interface Params {
  params: { slug: string };
}

export const dynamicParams = false;

export function generateStaticParams(): Array<{ slug: string }> {
  return notes.map((n) => ({ slug: n.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const note = getNote(params.slug);
  if (note === undefined) return {};
  return {
    title: `${note.title} - Pranit Patil`,
    description: note.desc,
  };
}

const fmt = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const stagger = (i: number): React.CSSProperties =>
  ({ "--i": i }) as React.CSSProperties;

const NotePage = ({ params }: Params): JSX.Element => {
  const note = getNote(params.slug);
  if (note === undefined) notFound();

  const i = notes.findIndex((n) => n.slug === note.slug);
  const next = notes[(i + 1) % notes.length];
  const { Body } = note;

  return (
    <main className="mx-auto max-w-5xl px-5 pb-10 md:px-8">
      <header className="pt-6 md:pt-[6vh]">
        <Link
          href="/notes"
          className="rise group inline-flex items-center gap-2 text-sm text-secondary transition-colors duration-200 hover:text-ink"
          style={stagger(0)}
        >
          <span
            aria-hidden
            className="transition-transform duration-200 ease-out hoverable:group-hover:-translate-x-1"
          >
            ←
          </span>
          All notes
        </Link>
        <p
          className="rise mt-10 font-mono text-xs uppercase tracking-[0.14em] text-secondary"
          style={stagger(1)}
        >
          <span className="text-primary">{note.topic}</span> · Updated{" "}
          {fmt.format(new Date(note.updatedAt))}
          {note.status !== undefined && <> · {note.status}</>}
        </p>
        <h1
          className="rise mt-4 max-w-3xl text-[clamp(2.25rem,6vw,4rem)] font-semibold leading-[1.06] tracking-[-0.03em]"
          style={stagger(2)}
        >
          {note.title}
        </h1>
        <p
          className="rise mt-5 max-w-2xl text-lg leading-relaxed text-secondary md:text-xl"
          style={stagger(3)}
        >
          {note.desc}.
        </p>
        {note.links.length > 0 && (
          <div
            className="rise mt-7 flex flex-wrap gap-x-8 gap-y-3 text-[15px]"
            style={stagger(4)}
          >
            {note.links.map((link) => {
              const external = link.href.startsWith("http");
              return (
                <a
                  key={link.href}
                  href={link.href}
                  {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="group inline-flex items-center gap-2 font-medium text-ink"
                >
                  {link.label}
                  <span
                    aria-hidden
                    className="transition-transform duration-200 ease-out hoverable:group-hover:-translate-y-0.5 hoverable:group-hover:translate-x-0.5"
                  >
                    {external ? "↗" : "→"}
                  </span>
                </a>
              );
            })}
          </div>
        )}
      </header>

      <article className="mx-auto mt-12 max-w-2xl md:mt-16">
        <Body />
      </article>

      {next.slug !== note.slug && (
        <Link
          href={`/notes/${next.slug}`}
          className="reveal group mx-auto mt-28 block max-w-2xl border-t border-line pt-10 text-ink md:mt-40"
        >
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-secondary">
            Next note
          </span>
          <span className="mt-3 flex items-center gap-3 text-2xl font-medium tracking-tight md:text-4xl">
            {next.title}
            <span
              aria-hidden
              className="transition-transform duration-300 ease-out hoverable:group-hover:translate-x-2"
            >
              →
            </span>
          </span>
          <span className="mt-2 block text-secondary">{next.desc}</span>
        </Link>
      )}
    </main>
  );
};

export default NotePage;
