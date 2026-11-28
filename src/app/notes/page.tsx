import { type Metadata } from "next";
import Link from "next/link";
import React from "react";
import { notes } from "@/content/notes";

export const metadata: Metadata = {
  title: "Notes - Pranit Patil",
  description:
    "Illustrated notes on what Pranit Patil is building and learning: databases, performance, AI and LLM serving.",
};

const fmt = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const stagger = (i: number): React.CSSProperties =>
  ({ "--i": i }) as React.CSSProperties;

const NotesPage = (): JSX.Element => {
  return (
    <main className="mx-auto max-w-5xl px-5 pb-10 md:px-8">
      <header className="pt-6 md:pt-[6vh]">
        <p
          className="rise font-mono text-xs uppercase tracking-[0.14em] text-secondary"
          style={stagger(0)}
        >
          <span className="text-primary">Notes</span> · {notes.length} so far
        </p>
        <h1
          className="rise mt-4 text-[clamp(2.5rem,7vw,5rem)] font-semibold leading-[1.04] tracking-[-0.035em]"
          style={stagger(1)}
        >
          Things I&apos;m building and learning.
        </h1>
        <p
          className="rise mt-5 max-w-2xl text-lg leading-relaxed text-secondary md:text-xl"
          style={stagger(2)}
        >
          Short, illustrated write-ups from my own projects and study. Each one
          is kept up to date as the work moves on.
        </p>
      </header>

      <ul className="mt-16 border-t border-line md:mt-24">
        {notes.map((n, i) => (
          <li
            key={n.slug}
            className="rise border-b border-line"
            style={stagger(3 + i)}
          >
            <Link
              href={`/notes/${n.slug}`}
              className="group grid gap-x-8 gap-y-2 py-7 text-ink md:grid-cols-[8rem_1fr_auto] md:items-baseline"
            >
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-primary">
                {n.topic}
              </span>
              <span>
                <span className="block text-xl font-medium leading-snug tracking-tight decoration-line underline-offset-4 group-hover:underline md:text-2xl">
                  {n.title}
                </span>
                <span className="mt-1.5 block text-[15px] leading-relaxed text-secondary">
                  {n.desc}
                </span>
              </span>
              <span className="font-mono text-xs text-secondary">
                {n.status ?? `Updated ${fmt.format(new Date(n.updatedAt))}`}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
};

export default NotesPage;
