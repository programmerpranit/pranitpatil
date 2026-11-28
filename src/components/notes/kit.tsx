import React from "react";

// Building blocks for notes: prose, callouts and diagrams.
// Diagrams are plain HTML and CSS (or inline SVG) in the site palette, so they
// reflow on a phone and stay sharp at any zoom. Keep every label short.

export type Tone = "plain" | "ink" | "accent" | "muted";

const TONE: Record<Tone, string> = {
  plain: "border-line bg-paper text-ink",
  ink: "border-ink bg-ink text-paper",
  accent: "border-primary bg-primary/10 text-ink",
  muted: "border-line bg-surface text-ink",
};

const SUB_TONE: Record<Tone, string> = {
  plain: "text-secondary",
  ink: "text-paper/70",
  accent: "text-secondary",
  muted: "text-secondary",
};

// ---------- Prose ----------

export const H2 = ({ children }: { children: React.ReactNode }): JSX.Element => (
  <h2 className="reveal mt-16 text-2xl font-semibold tracking-tight text-ink md:mt-20 md:text-[28px]">
    {children}
  </h2>
);

export const P = ({ children }: { children: React.ReactNode }): JSX.Element => (
  <p className="reveal mt-5 text-[17px] leading-[1.75] text-ink">{children}</p>
);

export const Ul = ({ items }: { items: React.ReactNode[] }): JSX.Element => (
  <ul className="reveal mt-5 space-y-3">
    {items.map((item, i) => (
      <li
        key={i}
        className="grid grid-cols-[1.25rem_1fr] text-[17px] leading-[1.7]"
      >
        <span aria-hidden className="text-primary">
          –
        </span>
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

export const Code = ({ children }: { children: React.ReactNode }): JSX.Element => (
  <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-[0.85em] text-ink">
    {children}
  </code>
);

export const Callout = ({
  label = "In short",
  children,
}: {
  label?: string;
  children: React.ReactNode;
}): JSX.Element => (
  <aside className="reveal mt-8 rounded-lg border border-line bg-surface px-5 py-4 md:px-6 md:py-5">
    <p className="font-mono text-xs uppercase tracking-[0.14em] text-primary">
      {label}
    </p>
    <div className="mt-2 text-[17px] leading-[1.7] text-ink">{children}</div>
  </aside>
);

// ---------- Figures ----------

export const Figure = ({
  n,
  caption,
  children,
}: {
  n: number;
  caption: React.ReactNode;
  children: React.ReactNode;
}): JSX.Element => (
  <figure className="reveal my-10 md:-mx-6">
    <div className="rounded-xl border border-line bg-paper p-4 md:p-6">
      {children}
    </div>
    <figcaption className="mt-3 px-1 text-sm leading-relaxed text-secondary">
      <span className="font-mono text-xs uppercase tracking-[0.14em] text-primary">
        Fig {n}
      </span>{" "}
      {caption}
    </figcaption>
  </figure>
);

export const Box = ({
  title,
  sub,
  tone = "plain",
  className = "",
}: {
  title: React.ReactNode;
  sub?: React.ReactNode;
  tone?: Tone;
  className?: string;
}): JSX.Element => (
  <div className={`rounded-lg border px-3 py-2.5 ${TONE[tone]} ${className}`}>
    <p className="text-[15px] font-medium leading-snug">{title}</p>
    {sub !== undefined && (
      <p className={`mt-1 text-[13px] leading-snug ${SUB_TONE[tone]}`}>
        {sub}
      </p>
    )}
  </div>
);

const Arrow = ({ label }: { label?: string }): JSX.Element => (
  <div
    aria-hidden
    className="flex shrink-0 items-center justify-center gap-2 py-1 font-mono text-[11px] text-secondary md:flex-col md:gap-0 md:px-1 md:py-0"
  >
    <span className="text-base text-primary md:hidden">↓</span>
    <span className="hidden text-base text-primary md:inline">→</span>
    {label !== undefined && <span>{label}</span>}
  </div>
);

export interface Step {
  title: React.ReactNode;
  sub?: React.ReactNode;
  tone?: Tone;
  /** Label on the arrow that leads into this step. */
  via?: string;
}

// A left-to-right flow on wide screens, top-to-bottom on a phone.
export const Flow = ({ steps }: { steps: Step[] }): JSX.Element => (
  <ol className="flex flex-col md:flex-row md:items-stretch">
    {steps.map((s, i) => (
      <li key={i} className="flex flex-col md:flex-1 md:flex-row">
        {i > 0 && <Arrow label={s.via} />}
        <Box
          title={s.title}
          sub={s.sub}
          tone={s.tone}
          className="md:flex-1"
        />
      </li>
    ))}
  </ol>
);

export const Lane = ({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}): JSX.Element => (
  <div className="grid gap-2 md:grid-cols-[7rem_1fr] md:items-center md:gap-4">
    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-secondary">
      {label}
    </p>
    <div>{children}</div>
  </div>
);

const BAR_TONE: Record<Tone, string> = {
  plain: "bg-secondary/50",
  ink: "bg-ink",
  accent: "bg-primary",
  muted: "bg-line",
};

export interface BarRow {
  label: string;
  value: number;
  tone?: Tone;
  note?: string;
}

// Horizontal bars, one per row, scaled to the largest value.
export const Bars = ({
  rows,
  unit = "",
  format = (v: number) => new Intl.NumberFormat("en-US").format(v),
}: {
  rows: BarRow[];
  unit?: string;
  format?: (v: number) => string;
}): JSX.Element => {
  const max = Math.max(...rows.map((r) => r.value));
  return (
    <ul className="space-y-4">
      {rows.map((r, i) => (
        <li key={r.label}>
          <div className="flex items-baseline justify-between gap-4 text-sm">
            <span className="text-ink">{r.label}</span>
            <span className="font-mono text-xs text-ink">
              {format(r.value)}
              {unit}
            </span>
          </div>
          <div className="mt-1.5 h-2.5 rounded-full bg-surface">
            <span
              className={`cap-bar block h-2.5 rounded-full ${
                BAR_TONE[r.tone ?? "ink"]
              }`}
              style={
                {
                  "--i": i,
                  width: `${Math.max(1.5, (r.value / max) * 100)}%`,
                } as React.CSSProperties
              }
            />
          </div>
          {r.note !== undefined && (
            <p className="mt-1 text-[13px] text-secondary">{r.note}</p>
          )}
        </li>
      ))}
    </ul>
  );
};

export interface Segment {
  label: string;
  value: number;
  tone: Tone;
}

// One bar split into parts, with a legend underneath.
export const Split = ({
  parts,
  unit = "",
}: {
  parts: Segment[];
  unit?: string;
}): JSX.Element => {
  const total = parts.reduce((s, p) => s + p.value, 0);
  return (
    <div>
      <div className="flex h-9 overflow-hidden rounded-md">
        {parts.map((p) => (
          <span
            key={p.label}
            className={`${BAR_TONE[p.tone]} h-full`}
            style={{ width: `${(p.value / total) * 100}%` }}
          />
        ))}
      </div>
      <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
        {parts.map((p) => (
          <li key={p.label} className="flex items-center gap-2.5">
            <span
              className={`inline-block h-2.5 w-2.5 shrink-0 rounded-full ${
                BAR_TONE[p.tone]
              }`}
            />
            <span className="text-ink">{p.label}</span>
            <span className="ml-auto font-mono text-xs text-secondary sm:ml-0">
              {p.value}
              {unit}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};
