import React from "react";
import Link from "next/link";
import { experience } from "@/content/experience";
import Section from "./Section";

const ExperienceSection = (): JSX.Element => {
  return (
    <Section id="experience" index="01" label="Experience">
      <ol className="border-t border-line">
        {experience.map((item) => (
          <li
            key={item.company}
            className="reveal grid gap-2 border-b border-line py-8 md:grid-cols-[1fr_auto] md:gap-8"
          >
            <div>
              <h3 className="text-xl font-medium leading-snug tracking-tight md:text-2xl">
                {item.role}
                <span className="text-secondary"> at {item.company}</span>
              </h3>
              <p className="mt-3 max-w-xl text-secondary">{item.impact}</p>
            </div>
            <p className="font-mono text-xs leading-7 text-secondary md:order-none md:text-right">
              {item.start} to {item.end}
              <br className="max-md:hidden" />
              <span className="md:hidden"> · </span>
              {item.location}
            </p>
          </li>
        ))}
      </ol>

      <Link
        href="/about"
        className="group mt-8 inline-flex items-center gap-2 text-[15px] font-medium text-ink"
      >
        Full experience and resume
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

export default ExperienceSection;
