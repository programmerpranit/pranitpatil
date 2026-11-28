import Link from "next/link";
import React from "react";
import { blogs } from "@/content/blogs";
import { notes } from "@/content/notes";
import Section from "./Section";

interface Entry {
  date: string;
  title: string;
  tag: string;
  href: string;
}

const fmt = new Intl.DateTimeFormat("en-GB", {
  month: "short",
  year: "numeric",
  timeZone: "Asia/Kolkata",
});

const entries: Entry[] = [
  ...notes.map((n) => ({
    date: n.createdAt,
    title: n.title,
    tag: "Note",
    href: `/notes/${n.slug}`,
  })),
  ...blogs.map((b) => ({
    date: b.createdAt,
    title: b.title,
    tag: "Article",
    href: `/blogs/${b.slug}`,
  })),
  {
    date: "2022-10-12T00:00:00.000Z",
    title:
      "Web Development 101, a workshop at A. C. Patil College of Engineering",
    tag: "Talk",
    href: "/talk",
  },
].sort((a, b) => b.date.localeCompare(a.date));

const WritingSection = (): JSX.Element => {
  return (
    <Section id="writing" index="03" label="Notes, writing & talks">
      <ul className="border-t border-line">
        {entries.map((e) => (
          <li key={e.href} className="reveal border-b border-line">
            <Link
              href={e.href}
              className="group grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 py-5 text-ink md:grid-cols-[6.5rem_1fr_auto]"
            >
              <span className="font-mono text-xs text-secondary max-md:col-span-2">
                {fmt.format(new Date(e.date))}
              </span>
              <span className="text-[17px] leading-snug decoration-line underline-offset-4 group-hover:underline">
                {e.title}
              </span>
              <span className="font-mono text-xs text-secondary">{e.tag}</span>
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href="/notes"
        className="reveal group mt-8 inline-flex items-center gap-2 font-medium text-ink"
      >
        All notes
        <span
          aria-hidden
          className="transition-transform duration-200 ease-out hoverable:group-hover:translate-x-1"
        >
          →
        </span>
      </Link>
    </Section>
  );
};

export default WritingSection;
