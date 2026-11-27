import React from "react";
import type { CoverMotif } from "@/content/projects";

// Generated cover art for projects that have no screenshot. Pure SVG, so it's
// crisp at any size and costs nothing to load. The small motion loops live in
// globals.css (.cv-*) and only run when reduced motion is not requested.

const INK = "#1e1a11";
const TEAL = "#237c88";
const LINE = "#d6d1c6";

const Bars = (): JSX.Element => {
  const values = [100, 1350, 1200, 1400, 1400, 3000, 3200, 4200, 4500];
  const max = 4500;
  const w = 20;
  const gap = 8;
  const left = 46;
  const base = 168;
  return (
    <g>
      <line x1={left - 8} y1={base} x2={292} y2={base} stroke={LINE} />
      {values.map((v, i) => {
        const h = Math.max(3, (v / max) * 118);
        const last = i === values.length - 1;
        const style: Record<string, number> = { "--i": i };
        return (
          <rect
            key={i}
            className="cv-bar"
            style={style as React.CSSProperties}
            x={left + i * (w + gap)}
            y={base - h}
            width={w}
            height={h}
            rx={2}
            fill={last ? TEAL : INK}
            opacity={last ? 1 : 0.14 + (i / values.length) * 0.6}
          />
        );
      })}
      <text
        x={292}
        y={40}
        textAnchor="end"
        fontFamily="ui-monospace, monospace"
        fontSize="11"
        fill={TEAL}
      >
        4,500 VUs
      </text>
    </g>
  );
};

const REEL_WORDS = [
  "Consistent hashing",
  "MVCC",
  "Backpressure",
  "Bloom filters",
  "CRDTs",
  "Circuit breakers",
  // The first three again, so the loop in .cv-reel wraps seamlessly.
  "Consistent hashing",
  "MVCC",
  "Backpressure",
];

const Reel = (): JSX.Element => (
  <g>
    <defs>
      <clipPath id="cv-reel-clip">
        <rect x={40} y={34} width={240} height={132} rx={10} />
      </clipPath>
      <linearGradient id="cv-reel-fade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#f0ede4" stopOpacity="1" />
        <stop offset="0.35" stopColor="#f0ede4" stopOpacity="0" />
        <stop offset="0.65" stopColor="#f0ede4" stopOpacity="0" />
        <stop offset="1" stopColor="#f0ede4" stopOpacity="1" />
      </linearGradient>
    </defs>
    <rect
      x={40}
      y={34}
      width={240}
      height={132}
      rx={10}
      fill="none"
      stroke={LINE}
    />
    <g clipPath="url(#cv-reel-clip)">
      <g className="cv-reel">
        {REEL_WORDS.map((word, i) => (
          <text
            key={i}
            x={160}
            y={72 + i * 34}
            textAnchor="middle"
            fontSize="17"
            fontWeight={500}
            fill={INK}
            opacity={0.75}
          >
            {word}
          </text>
        ))}
      </g>
      <rect x={40} y={34} width={240} height={132} fill="url(#cv-reel-fade)" />
    </g>
    <rect
      x={52}
      y={83}
      width={216}
      height={34}
      rx={6}
      fill="none"
      stroke={TEAL}
      strokeWidth={1.5}
    />
  </g>
);

const Layers = (): JSX.Element => {
  const rows = [
    { y: 44, w: 72, label: "memtable", teal: true },
    { y: 78, w: 132, label: "L0", teal: false },
    { y: 112, w: 188, label: "L1", teal: false },
    { y: 146, w: 236, label: "L2", teal: false },
  ];
  return (
    <g>
      {rows.map((r, i) => {
        const style: Record<string, number> = { "--i": i };
        return (
          <g key={r.label} className="cv-layer" style={style as React.CSSProperties}>
            <rect
              x={160 - r.w / 2}
              y={r.y}
              width={r.w}
              height={22}
              rx={4}
              fill={r.teal ? TEAL : INK}
              opacity={r.teal ? 1 : 0.12 + i * 0.12}
            />
            <text
              x={160 + r.w / 2 + 8}
              y={r.y + 15}
              fontFamily="ui-monospace, monospace"
              fontSize="10"
              fill={INK}
              opacity={0.55}
            >
              {r.label}
            </text>
          </g>
        );
      })}
    </g>
  );
};

const Chat = (): JSX.Element => (
  <g>
    <rect x={40} y={40} width={150} height={34} rx={17} fill={INK} opacity={0.1} />
    <text x={58} y={62} fontSize="12" fill={INK} opacity={0.8}>
      Revenue by month?
    </text>
    <rect
      x={120}
      y={88}
      width={160}
      height={80}
      rx={10}
      fill="#faf7ee"
      stroke={LINE}
    />
    <path
      className="cv-line"
      d="M134 152 L160 140 L186 146 L212 122 L238 128 L264 104"
      fill="none"
      stroke={TEAL}
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      pathLength={1}
    />
    <text
      x={134}
      y={106}
      fontFamily="ui-monospace, monospace"
      fontSize="9"
      fill={INK}
      opacity={0.5}
    >
      SELECT … GROUP BY month
    </text>
  </g>
);

const ID_ROWS = [
  "01JD8Z4Q2W7X9K3M5N",
  "f47ac10b-58cc-4372",
  "V1StGXR8_Z5jdHi6B",
  "2VJ9m0Dq7kLrX1aCb",
  "ckzb3v5x0000g7y8",
  "7123856309485158",
];

const Ids = (): JSX.Element => (
  <g fontFamily="ui-monospace, monospace" fontSize="13">
    {ID_ROWS.map((id, i) => {
      const style: Record<string, number> = { "--i": i };
      return (
        <text
          key={id}
          className="cv-id"
          style={style as React.CSSProperties}
          x={48}
          y={52 + i * 22}
          fill={i === 2 ? TEAL : INK}
          opacity={i === 2 ? 1 : 0.5}
        >
          {id}
        </text>
      );
    })}
  </g>
);

const MOTIFS: Record<CoverMotif, () => JSX.Element> = {
  bars: Bars,
  reel: Reel,
  layers: Layers,
  chat: Chat,
  ids: Ids,
};

interface ProjectCoverProps {
  motif: CoverMotif;
  label?: string;
  className?: string;
}

const ProjectCover = ({
  motif,
  label,
  className = "",
}: ProjectCoverProps): JSX.Element => {
  const Motif = MOTIFS[motif];
  return (
    <svg
      viewBox="0 0 320 200"
      preserveAspectRatio="xMidYMid slice"
      className={`block h-full w-full bg-surface ${className}`}
      aria-hidden
    >
      <Motif />
      {label !== undefined && (
        <text
          x={16}
          y={178}
          fontFamily="ui-monospace, monospace"
          fontSize="9"
          letterSpacing="1.2"
          fill={INK}
          opacity={0.45}
        >
          {label.toUpperCase()}
        </text>
      )}
    </svg>
  );
};

export default ProjectCover;
