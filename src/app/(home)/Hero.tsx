import React from "react";
import HeroField from "./HeroField";

// Feeds the --i custom property that offsets each .rise animation.
const stagger = (i: number): React.CSSProperties => {
  const style: Record<string, number> = { "--i": i };
  return style;
};

const Hero = (): JSX.Element => {
  return (
    <section className="relative isolate pb-4 pt-10 md:pt-[9vh]">
      {/* Motion graphic. Bleeds to the page gutters and fades out under the
          copy (see .hero-field-wrap in globals.css). */}
      <div className="hero-field-wrap absolute -inset-x-5 -top-24 bottom-0 -z-10 md:-inset-x-8">
        <HeroField />
      </div>
      <p
        className="rise mb-5 font-mono text-xs uppercase tracking-[0.14em] text-secondary md:mb-6"
        style={stagger(0)}
      >
        Forward Deployed Engineer · Mumbai
      </p>
      {/* Sized by width and height so the whole hero fits the first screen,
          even on short laptop viewports. */}
      <h1 className="text-[clamp(2.5rem,min(6.4vw,11vh),5.25rem)] font-semibold leading-[1.04] tracking-[-0.035em]">
        <span className="rise inline-block font-black" style={stagger(1)}>
          Heavy
        </span>{" "}
        <span className="rise inline-block" style={stagger(2)}>
          business
        </span>{" "}
        <span className="rise inline-block" style={stagger(3)}>
          problems,
        </span>
        <br className="max-md:hidden" />{" "}
        <span className="rise inline-block" style={stagger(4)}>
          shipped
        </span>{" "}
        <span className="rise inline-block" style={stagger(5)}>
          {/* The thin copy sets the width; the animated copy overlays it and may
              overflow while heavy. "and fast." only rises after the thinning
              ends, so nothing ever reflows. */}
          <span className="relative inline-block">
            <span aria-hidden className="invisible font-extralight">
              light
            </span>
            <span className="shed absolute left-0 top-0 whitespace-nowrap text-primary">
              light
            </span>
          </span>
        </span>{" "}
        <span className="rise inline-block" style={stagger(24)}>
          and fast.
        </span>
      </h1>

      <p
        className="rise mt-7 max-w-2xl text-lg leading-relaxed text-secondary md:mt-8"
        style={stagger(7)}
      >
        I embed with client teams, find the problem worth solving, and ship the
        software that solves it. Part engineer, part consultant, part product
        manager: from the first requirements workshop to production, with AI
        wherever it actually moves the business.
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
    </section>
  );
};

export default Hero;
