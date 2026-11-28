import React from "react";
import HeroStage from "./HeroStage";

// Feeds the --i custom property that offsets each .rise animation.
const stagger = (i: number): React.CSSProperties => {
  const style: Record<string, number> = { "--i": i };
  return style;
};

const Hero = (): JSX.Element => {
  return (
    <section className="grid items-center gap-10 pb-4 pt-10 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:gap-12 md:pt-[7vh]">
      <div>
        <p
          className="rise mb-5 font-mono text-xs uppercase tracking-[0.14em] text-secondary md:mb-6"
          style={stagger(0)}
        >
          Software Engineer · Forward Deployed · Mumbai
        </p>
        <h1 className="text-[clamp(2.6rem,min(5.6vw,10vh),4.4rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
          <span className="rise inline-block" style={stagger(1)}>
            I
          </span>{" "}
          <span className="rise inline-block" style={stagger(2)}>
            own
          </span>{" "}
          <span className="rise inline-block" style={stagger(3)}>
            the
          </span>{" "}
          {/* The weight of the sentence lands on this word. */}
          <span className="thud inline-block font-black text-ink">heavy</span>{" "}
          <span className="rise inline-block" style={stagger(5)}>
            problems.
          </span>
        </h1>

        <p
          className="rise mt-7 max-w-xl text-lg leading-relaxed text-secondary md:mt-8"
          style={stagger(7)}
        >
          Software engineer with 3+ years shipping production systems, the
          last 2 embedded with enterprise clients like Tata Motors. I take a
          problem from the first requirements call to production, lead small
          teams that ship ahead of plan, and use AI where it makes us faster.
        </p>

        <div
          className="rise mt-7 flex flex-wrap gap-x-8 gap-y-3 text-[15px]"
          style={stagger(8)}
        >
          <a
            href="#work"
            className="group inline-flex items-center gap-2 font-medium text-ink"
          >
            See the work
            <span
              aria-hidden
              className="transition-transform duration-200 ease-out hoverable:group-hover:translate-y-0.5"
            >
              ↓
            </span>
          </a>
          <a
            href="/resume-pranit-patil.pdf"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 text-secondary transition-colors duration-200 hover:text-ink"
          >
            Resume
            <span
              aria-hidden
              className="transition-transform duration-200 ease-out hoverable:group-hover:-translate-y-0.5 hoverable:group-hover:translate-x-0.5"
            >
              ↗
            </span>
          </a>
        </div>
      </div>

      <div
        className="rise mx-auto w-full max-w-[30rem] md:max-w-none"
        style={stagger(6)}
      >
        <HeroStage />
      </div>
    </section>
  );
};

export default Hero;
