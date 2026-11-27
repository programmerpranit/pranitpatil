"use client";

import React, { useEffect, useRef } from "react";

// Motion graphic behind the hero: a quiet network of services with requests
// (teal packets) travelling between them. Nodes drift a little, lean away from
// the pointer and light up when a packet lands.
//
// Cost control: one canvas, no library, devicePixelRatio capped at 2, node
// count scales with area, and the loop stops when the hero is off screen or
// the tab is hidden. With reduced motion it draws one still frame.

interface Node {
  x: number; // home position
  y: number;
  ox: number; // current offset from home
  oy: number;
  phase: number;
  glow: number;
  links: number[];
}

interface Packet {
  from: number;
  to: number;
  t: number;
  speed: number;
}

const INK = "30, 26, 17";
const TEAL = "35, 124, 136";

const HeroField = (): JSX.Element => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas === null) return;
    const ctx = canvas.getContext("2d");
    if (ctx === null) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let nodes: Node[] = [];
    let packets: Packet[] = [];
    let width = 0;
    let height = 0;
    let raf: number | null = null;
    let visible = true;
    let last = 0;
    let spawnClock = 0;
    const pointer = { x: -9999, y: -9999 };

    // Small deterministic PRNG so the layout is stable between resizes.
    let seed = 7;
    const rand = (): number => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    const build = (): void => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      seed = 7;
      const count = Math.max(
        14,
        Math.min(46, Math.round((width * height) / 16000))
      );
      // Jittered grid: even coverage without clumps.
      const cols = Math.max(3, Math.round(Math.sqrt((count * width) / height)));
      const rows = Math.max(3, Math.ceil(count / cols));
      const cw = width / cols;
      const ch = height / rows;
      nodes = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          nodes.push({
            x: (c + 0.15 + rand() * 0.7) * cw,
            y: (r + 0.15 + rand() * 0.7) * ch,
            ox: 0,
            oy: 0,
            phase: rand() * Math.PI * 2,
            glow: 0,
            links: [],
          });
        }
      }
      // Link each node to its 2 nearest neighbours.
      nodes.forEach((n, i) => {
        const nearest = nodes
          .map((m, j) => ({ j, d: (m.x - n.x) ** 2 + (m.y - n.y) ** 2 }))
          .filter((e) => e.j !== i)
          .sort((a, b) => a.d - b.d)
          .slice(0, 2);
        nearest.forEach(({ j }) => {
          if (!n.links.includes(j)) n.links.push(j);
          if (!nodes[j].links.includes(i)) nodes[j].links.push(i);
        });
      });
      packets = [];
    };

    const spawn = (): void => {
      const from = Math.floor(rand() * nodes.length);
      const n = nodes[from];
      if (n === undefined || n.links.length === 0) return;
      const to = n.links[Math.floor(rand() * n.links.length)];
      packets.push({ from, to, t: 0, speed: 0.45 + rand() * 0.5 });
    };

    const pos = (n: Node): { x: number; y: number } => ({
      x: n.x + n.ox,
      y: n.y + n.oy,
    });

    const draw = (time: number, dt: number): void => {
      ctx.clearRect(0, 0, width, height);
      const s = time / 1000;

      // Nodes drift and lean away from the pointer (spring back home).
      for (const n of nodes) {
        const driftX = Math.sin(s * 0.35 + n.phase) * 4;
        const driftY = Math.cos(s * 0.3 + n.phase * 1.3) * 4;
        const dx = n.x - pointer.x;
        const dy = n.y - pointer.y;
        const d2 = dx * dx + dy * dy;
        let px = 0;
        let py = 0;
        if (d2 < 140 * 140) {
          const d = Math.sqrt(d2) || 1;
          const f = (1 - d / 140) * 22;
          px = (dx / d) * f;
          py = (dy / d) * f;
          n.glow = Math.max(n.glow, 1 - d / 140);
        }
        n.ox += (driftX + px - n.ox) * Math.min(1, dt * 6);
        n.oy += (driftY + py - n.oy) * Math.min(1, dt * 6);
        n.glow = Math.max(0, n.glow - dt * 1.2);
      }

      // Edges.
      ctx.lineWidth = 1;
      nodes.forEach((n, i) => {
        const a = pos(n);
        for (const j of n.links) {
          if (j < i) continue;
          const b = pos(nodes[j]);
          const g = Math.max(n.glow, nodes[j].glow);
          ctx.strokeStyle =
            g > 0.02 ? `rgba(${TEAL}, ${0.12 + g * 0.35})` : `rgba(${INK}, 0.09)`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      });

      // Packets with a short trail.
      packets = packets.filter((p) => {
        p.t += dt * p.speed;
        const a = pos(nodes[p.from]);
        const b = pos(nodes[p.to]);
        if (p.t >= 1) {
          nodes[p.to].glow = 1;
          return false;
        }
        const x = a.x + (b.x - a.x) * p.t;
        const y = a.y + (b.y - a.y) * p.t;
        const tail = Math.max(0, p.t - 0.18);
        const grad = ctx.createLinearGradient(
          a.x + (b.x - a.x) * tail,
          a.y + (b.y - a.y) * tail,
          x,
          y
        );
        grad.addColorStop(0, `rgba(${TEAL}, 0)`);
        grad.addColorStop(1, `rgba(${TEAL}, 0.75)`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(a.x + (b.x - a.x) * tail, a.y + (b.y - a.y) * tail);
        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.fillStyle = `rgba(${TEAL}, 1)`;
        ctx.beginPath();
        ctx.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx.fill();
        return true;
      });

      // Nodes on top.
      for (const n of nodes) {
        const p = pos(n);
        if (n.glow > 0.02) {
          ctx.fillStyle = `rgba(${TEAL}, ${n.glow * 0.18})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 4 + n.glow * 10, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle =
          n.glow > 0.02
            ? `rgba(${TEAL}, ${0.5 + n.glow * 0.5})`
            : `rgba(${INK}, 0.28)`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const frame = (time: number): void => {
      const dt = last === 0 ? 0.016 : Math.min(0.05, (time - last) / 1000);
      last = time;
      spawnClock += dt;
      // Roughly 3 to 4 requests in flight per 10 nodes.
      const interval = 3.2 / Math.max(1, nodes.length);
      while (spawnClock > interval) {
        spawnClock -= interval;
        if (packets.length < nodes.length * 0.4) spawn();
      }
      draw(time, dt);
      raf = requestAnimationFrame(frame);
    };

    const start = (): void => {
      if (raf !== null || reduced.matches || !visible || document.hidden)
        return;
      last = 0;
      raf = requestAnimationFrame(frame);
    };

    const stop = (): void => {
      if (raf !== null) cancelAnimationFrame(raf);
      raf = null;
    };

    const still = (): void => {
      // Reduced motion: a single calm frame with a few packets mid-flight.
      stop();
      packets = [];
      for (let i = 0; i < Math.round(nodes.length * 0.25); i++) spawn();
      packets.forEach((p) => {
        p.t = 0.3 + rand() * 0.5;
      });
      draw(0, 0);
    };

    const render = (): void => {
      if (reduced.matches) still();
      else start();
    };

    build();
    render();

    const ro = new ResizeObserver(() => {
      build();
      if (reduced.matches) still();
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
        else stop();
      },
      { threshold: 0 }
    );
    io.observe(canvas);

    const onVisibility = (): void => {
      if (document.hidden) stop();
      else start();
    };
    const onMotionChange = (): void => {
      stop();
      render();
    };
    const onPointerMove = (e: PointerEvent): void => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
    };
    const onPointerLeave = (): void => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    document.addEventListener("visibilitychange", onVisibility);
    reduced.addEventListener("change", onMotionChange);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      reduced.removeEventListener("change", onMotionChange);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener(
        "pointerleave",
        onPointerLeave
      );
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="hero-field pointer-events-none absolute inset-0 h-full w-full"
    />
  );
};

export default HeroField;
