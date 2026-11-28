import { type Metadata } from "next";
import React from "react";
import { experience } from "@/content/experience";

export const metadata: Metadata = {
  title: "About - Pranit Patil",
  description:
    "Experience, skills and talks of Pranit Patil, a software engineer in Mumbai who works embedded with enterprise clients and leads small teams that ship.",
};

const About = (): JSX.Element => {
  return (
    <>
      <div className="mx-auto max-w-3xl px-5 pb-10 pt-16 md:px-8">
        <h1 className="text-[44px] font-semibold leading-[1.05] tracking-[-0.03em] md:text-[64px]">
          About
        </h1>

        <a
          href="/resume-pranit-patil.pdf"
          download
          className="mb-10 mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2 text-[15px] font-medium !text-paper transition-opacity duration-200 hover:opacity-80"
        >
          Download resume <span aria-hidden>↓</span>
        </a>

        <p>
          I&apos;m a software engineer in Mumbai with 3+ years building
          production web and mobile systems. For the last 2 years at Pure
          Billion Technologies I&apos;ve worked embedded with enterprise clients
          such as Tata Motors: I gather requirements with their stakeholders,
          design the solution end to end, and lead the small team that ships
          it, often ahead of plan.
        </p>
        <p className="mt-4">
          Most of my work is in Python (FastAPI), TypeScript, React and Next.js,
          and Flutter, and I use LLMs, agents and AI-assisted development where
          they make the team faster. Outside work I build things to understand
          them properly: a Redis-compatible database in Go, and a benchmark lab
          that measures how far a $6 server can go.
        </p>

        <h3 className="mb-4 mt-12">Experience</h3>

        {experience.map((item) => (
          <div key={item.company} className="mb-8">
            <h4 className="mb-1">
              {item.role} at {item.company}
            </h4>
            <p className="mb-3 text-secondary">
              {item.location} · {item.start} – {item.end}
            </p>
            <ul className="list-disc space-y-1 pl-5">
              {item.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </div>
        ))}

        <h3 className="mb-4 mt-12">Contract work</h3>

        <div className="mb-8">
          <h4 className="mb-1">Freelance Engineer at Eyetech: ECG training with eye tracking</h4>
          <p className="mb-3 text-secondary">Aug 2023 – May 2024</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>
              Built gaze tracking and heat maps for ECG trainees, on HTML
              Canvas.
            </li>
            <li>
              Processes 100+ gaze points per second client-side; made it 30%
              faster after profiling and render optimisation.
            </li>
          </ul>
          <p className="mt-3 text-secondary">
            Next.js · MongoDB · Tailwind CSS · WebGazer.js · HTML Canvas
          </p>
        </div>

        <h3 className="mb-4 mt-12">Education</h3>
        <div className="mb-8">
          <h4 className="mb-1">
            Bachelor of Computer Engineering, A.C. Patil College of Engineering
          </h4>
          <p className="text-secondary">
            Kharghar, Navi Mumbai · 2020 – 2024 · CGPA 7.89
          </p>
        </div>

        <h3 className="mb-4 mt-12">Skills</h3>
        <ul className="mb-8 list-disc space-y-1 pl-5">
          <li>
            Working with clients: requirements gathering, solution design,
            stakeholder demos, team leadership.
          </li>
          <li>Languages: Python, TypeScript, JavaScript, Dart, Go.</li>
          <li>
            Frontend and mobile: React, Next.js, Flutter (web and mobile), React
            Native, Tailwind CSS.
          </li>
          <li>
            Backend and data: FastAPI, Node.js, Express, REST, WebSockets;
            PostgreSQL, MongoDB, Snowflake, Supabase.
          </li>
          <li>
            Cloud and AI: AWS, GCP, Vercel, GitHub Actions; LLMs, agents, RAG,
            MCP, Claude Code.
          </li>
        </ul>

        <h3 className="mb-4 mt-12">Talks and community</h3>
        <ul className="list-disc space-y-1 pl-5">
          <li>Gave a talk on WASM at React Mumbai.</li>
          <li>
            Ran a React and web development workshop at my college for 30+
            students.
          </li>
          <li>Organized Ace of Hacks, a 24-hour hackathon.</li>
        </ul>
      </div>
    </>
  );
};

export default About;
