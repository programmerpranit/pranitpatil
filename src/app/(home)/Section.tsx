import React from "react";

interface SectionProps {
  id: string;
  index: string;
  label: string;
  children: React.ReactNode;
}

// Editorial row: a sticky mono label column beside the content column.
const Section = ({ id, index, label, children }: SectionProps): JSX.Element => {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-label`}
      className="mt-28 grid gap-6 md:mt-40 md:grid-cols-[180px_1fr] md:gap-10"
    >
      <div>
        <h2
          id={`${id}-label`}
          className="flex gap-3 font-mono text-xs font-normal uppercase leading-5 tracking-[0.14em] text-secondary md:sticky md:top-10"
        >
          <span className="text-primary">{index}</span>
          {label}
        </h2>
      </div>
      <div>{children}</div>
    </section>
  );
};

export default Section;
