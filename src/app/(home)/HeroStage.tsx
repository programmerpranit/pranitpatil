"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";

// The hero's motion piece, told in two beats:
//   1. Heavy: engineering problems drop in as dark slabs and pile into a tower.
//   2. Light: a teal scan passes, each slab flips over into the software that
//      replaced it, and the cards rise into a tidy list that floats.
// It plays once on load and can be replayed. Under reduced motion the
// button switches states instantly, with nothing moving.
//
// Layout is computed here in "stage units" (fractions of the stage width;
// the stage is square), so the server-rendered markup is already in place
// and the whole piece scales with its container (font size is in cqw).

interface Pair {
  problem: string;
  solution: string;
}

// Real problems from my work and projects (resume, /about and /work back
// each one), so the hero shows evidence rather than a services pitch.
const PAIRS: Pair[] = [
  { problem: "Inefficient polling strategy", solution: "3x lower server costs" },
  { problem: "200K+ data points to render", solution: "Smooth, virtualised list" },
  { problem: "Tight 3-month delivery plan", solution: "Phase 1 in 2.5 months" },
  { problem: "No connection pool on a $6 box", solution: "45x the users, same server" },
  { problem: "Questions stuck waiting on SQL", solution: "Plain-English analytics" },
  { problem: "Gaze data at 100+ points a second", solution: "30% faster heat maps" },
  { problem: "Failing accessibility checks", solution: "axe issues resolved" },
];

const FONT = 0.031; // font size as a fraction of stage width
const CHAR = FONT * 0.56; // average Geist glyph width
const PAD = 0.075; // horizontal padding, both sides
const H = 0.098; // slab height
const ICON = 0.05; // room for the check mark on shipped cards
const GAP = 0.018;
const ROT = [-1.5, 2.6, -3.2, 1.8, -2.4, 3.6, -1.2];
const JITTER = [0.0, -0.05, 0.06, -0.03, 0.07, -0.06, 0.03];

interface Placed extends Pair {
  key: number;
  level: number; // 0 = bottom of the tower
  pile: { x: number; y: number; w: number; r: number };
  done: { x: number; y: number; w: number };
}

const width = (text: string, extra = 0): number =>
  (text.length * CHAR + PAD + extra) * 1.06;

const DONE_W = Math.max(...PAIRS.map((p) => width(p.solution, ICON))) + 0.06;

const LAYOUT: Placed[] = (() => {
  // Widest problem at the bottom, like a real pile.
  const byWidth = PAIRS.map((p, key) => ({ ...p, key })).sort(
    (a, b) => b.problem.length - a.problem.length
  );
  const n = byWidth.length;
  return byWidth.map((p, level) => {
    const w = width(p.problem);
    const cx = 0.5 + JITTER[level];
    const x = Math.min(Math.max(cx - w / 2, 0.02), 0.98 - w);
    // Top of the tower ships first and lands in the top slot.
    const slot = n - 1 - level;
    return {
      ...p,
      level,
      pile: { x, y: 0.955 - (level + 1) * (H - 0.002), w, r: ROT[level] },
      // Shipped: one neat, centred column of equal-width cards.
      done: { x: (1 - DONE_W) / 2, y: 0.115 + slot * (H + GAP), w: DONE_W },
    };
  });
})();

const pct = (v: number): string => `${(v * 100).toFixed(3)}%`;

type Phase = "pile" | "shipped";

const HOLD_MS = 2400; // time on the finished pile before shipping

const HeroStage = (): JSX.Element => {
  // Server render shows the finished state, so no-JS visitors see it.
  const [phase, setPhase] = useState<Phase>("shipped");
  const [run, setRun] = useState(0); // bumps to restart the drop animation
  const [ready, setReady] = useState(false);
  const timer = useRef<number | null>(null);
  const reduced = useRef(false);

  const clear = (): void => {
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = null;
  };

  const drop = useCallback((): void => {
    clear();
    setPhase("pile");
    setRun((r) => r + 1);
    if (!reduced.current) {
      timer.current = window.setTimeout(() => {
        setPhase("shipped");
      }, HOLD_MS + LAYOUT.length * 110);
    }
  }, []);

  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    reduced.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const stage = stageRef.current;
    if (reduced.current || stage === null || !("IntersectionObserver" in window)) {
      setReady(true);
      if (!reduced.current) drop();
      return clear;
    }
    // Play the first drop when the stage is actually on screen (on phones
    // it sits below the copy).
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        setReady(true);
        drop();
      },
      { threshold: 0.35 }
    );
    io.observe(stage);
    return () => {
      io.disconnect();
      clear();
    };
  }, [drop]);

  const ship = (): void => {
    clear();
    setPhase("shipped");
  };

  const shipped = phase === "shipped";
  const n = LAYOUT.length;

  return (
    <div className="relative">
      <div
        ref={stageRef}
        className={`hero-stage relative aspect-square w-full ${
          ready ? "is-ready" : ""
        } ${shipped ? "is-shipped" : "is-pile"}`}
        aria-hidden
      >
        <span className="stage-label stage-label-pile">Before · the weight</span>
        <span className="stage-label stage-label-done">After · shipped</span>
        <span className="stage-ground" />
        <span key={`scan-${run}-${phase}`} className="stage-scan" />

        {LAYOUT.map((b) => {
          const pos = shipped ? b.done : b.pile;
          const r = shipped ? 0 : b.pile.r;
          const shipOrder = n - 1 - b.level;
          const style: Record<string, string | number> = {
            left: pct(pos.x),
            top: pct(pos.y),
            width: pct(pos.w),
            height: pct(H),
            "--r": `${r}deg`,
            "--drop-delay": `${b.level * 110}ms`,
            "--ship-delay": `${shipped ? shipOrder * 95 : b.level * 40}ms`,
          };
          return (
            <span
              key={`${b.key}-${run}`}
              className={`stage-block ${run > 0 && !shipped ? "is-dropping" : ""}`}
              style={style as React.CSSProperties}
            >
              <span className="stage-faces">
                <span className="stage-face stage-face-problem">
                  {b.problem}
                </span>
                <span className="stage-face stage-face-solution">
                  <span className="stage-check">✓</span>
                  {b.solution}
                </span>
              </span>
            </span>
          );
        })}
      </div>

      {/* Without JavaScript, show the finished list instead of hiding it. */}
      <noscript
        dangerouslySetInnerHTML={{
          __html:
            "<style>.hero-stage .stage-block{opacity:1!important}</style>",
        }}
      />

      {/* Same story for screen readers, without the theatre. */}
      <ul className="sr-only">
        {PAIRS.map((p) => (
          <li key={p.problem}>
            {p.problem}, shipped as: {p.solution}
          </li>
        ))}
      </ul>

      <div className="mt-3 flex items-center justify-between gap-4 font-mono text-xs text-secondary">
        <span>{shipped ? "7 problems, 7 shipped" : "7 problems, 0 shipped"}</span>
        <button
          type="button"
          onClick={shipped ? drop : ship}
          className="group rounded-none bg-transparent px-0 font-mono text-xs leading-6 tracking-normal text-ink underline decoration-line underline-offset-4 transition-colors duration-200 hover:decoration-primary"
        >
          {shipped ? "↺ Drop them again" : "Ship it →"}
        </button>
      </div>
    </div>
  );
};

export default HeroStage;
