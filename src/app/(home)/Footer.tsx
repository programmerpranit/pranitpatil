import React from "react";
import CopyEmail from "@/components/CopyEmail";
import LocalTime from "@/components/LocalTime";

const EMAIL = "dev@pranitpatil.com";

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/pranitcodes/" },
  { label: "GitHub", href: "https://github.com/programmerpranit" },
  { label: "X", href: "https://x.com/pranitcodes" },
  {
    label: "Play Store",
    href: "https://play.google.com/store/apps/developer?id=Pranit+Patil.",
  },
];

const Footer = (): JSX.Element => {
  return (
    <footer className="mx-auto mt-32 max-w-5xl px-5 pb-10 md:mt-48 md:px-8">
      <div className="reveal border-t border-ink pt-10">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-secondary">
          Contact
        </p>
        <p className="mt-6 max-w-3xl text-[34px] font-medium leading-[1.1] tracking-tight md:text-[56px]">
          Building a team that ships hard things? Let&apos;s talk.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href={`mailto:${EMAIL}`}
            className="group relative text-xl text-ink md:text-2xl"
          >
            {EMAIL}
            <span
              aria-hidden
              className="absolute -bottom-1 left-0 h-px w-full origin-left bg-ink transition-transform duration-300 ease-out hoverable:scale-x-0 hoverable:group-hover:scale-x-100"
            />
          </a>
          <CopyEmail email={EMAIL} />
          <a
            href="/resume-pranit-patil.pdf"
            target="_blank"
            rel="noreferrer"
            className="text-[15px] text-secondary transition-colors duration-200 hover:text-ink"
          >
            Resume <span aria-hidden>↗</span>
          </a>
          <a
            href="https://www.linkedin.com/in/pranitcodes/"
            target="_blank"
            rel="noreferrer"
            className="text-[15px] text-secondary transition-colors duration-200 hover:text-ink"
          >
            LinkedIn <span aria-hidden>↗</span>
          </a>
        </div>
      </div>

      <div className="mt-24 flex flex-col gap-4 border-t border-line pt-6 text-sm text-secondary md:flex-row md:items-center md:justify-between">
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="text-secondary transition-colors duration-200 hover:text-ink"
              >
                {s.label} <span aria-hidden>↗</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-6 font-mono text-xs">
          <LocalTime />
          <span>© {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
