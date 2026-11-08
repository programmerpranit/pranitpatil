"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useCallback, useEffect, useRef, useState } from "react";

interface WorkItem {
  title: string;
  desc: string;
  kind: "Case study" | "Website";
  href: string;
  image: string;
}

const work: WorkItem[] = [
  {
    title: "Blu Water Resort",
    desc: "Booking website for a resort",
    kind: "Case study",
    href: "/work/bluwaterresort",
    image: "/work/blu/bluwaterresort.png",
  },
  {
    title: "Lucky Numbers",
    desc: "A 1980s TV show, rebuilt as a mobile game",
    kind: "Case study",
    href: "/work/luckynumbers",
    image: "/work/luckynumbers/mockup-light.png",
  },
  {
    title: "Double Star",
    desc: "Casino betting game built for mass participation",
    kind: "Case study",
    href: "/work/doublestar",
    image: "/work/doublestar/doublestar.png",
  },
  {
    title: "Malshej Agro Resort",
    desc: "Resort website",
    kind: "Website",
    href: "https://www.malshejagro.com/",
    image: "/work/UI/malshej-web.jpg",
  },
  {
    title: "Air-O-Sea International",
    desc: "Company website",
    kind: "Website",
    href: "https://airoseainternational.com",
    image: "/work/UI/air-o-sea.jpg",
  },
  {
    title: "Darban Resort",
    desc: "Resort website",
    kind: "Website",
    href: "https://www.darbanresort.com/",
    image: "/work/UI/darban.png",
  },
  {
    title: "SKG Steeltech",
    desc: "Company website",
    kind: "Website",
    href: "https://skgsteeltech.com/",
    image: "/work/UI/skg.jpg",
  },
  {
    title: "Squirrel Resort",
    desc: "Resort website",
    kind: "Website",
    href: "https://www.squirrelresort.com/",
    image: "/work/UI/squirrel.png",
  },
];

const PREVIEW_W = 360;
const PREVIEW_H = 214;
const CURSOR_GAP = 32;

const RowInner = ({
  item,
  index,
}: {
  item: WorkItem;
  index: number;
}): JSX.Element => {
  const external = item.kind === "Website";
  return (
    <>
      <span className="font-mono text-xs leading-8 text-secondary">
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className="min-w-0 transition-transform duration-300 ease-out hoverable:group-hover/row:translate-x-2">
        <span className="block text-xl font-medium leading-8 tracking-tight md:text-[28px] md:leading-10">
          {item.title}
        </span>
        <span className="mt-1 block text-[15px] text-secondary">
          {item.desc}
        </span>
      </span>
      {/* Touch devices: no hover, so show the thumbnail inline. */}
      <span className="relative block aspect-[16/10] w-24 overflow-hidden rounded-md bg-surface hoverable:hidden sm:w-32">
        <Image
          src={item.image}
          alt=""
          fill
          sizes="128px"
          className="object-cover"
        />
      </span>
      <span className="hidden items-center gap-3 text-sm text-secondary hoverable:flex">
        <span className="font-mono text-xs">{item.kind}</span>
        <span
          aria-hidden
          className="inline-block text-ink transition-transform duration-300 ease-out hoverable:group-hover/row:translate-x-1"
        >
          {external ? "↗" : "→"}
        </span>
      </span>
    </>
  );
};

const WorkIndex = (): JSX.Element => {
  const [active, setActive] = useState<number | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });
  const raf = useRef<number | null>(null);
  const placed = useRef(false);
  const reduced = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduced.current = mq.matches;
    const onChange = (e: MediaQueryListEvent): void => {
      reduced.current = e.matches;
    };
    mq.addEventListener("change", onChange);
    return () => {
      mq.removeEventListener("change", onChange);
    };
  }, []);

  const loop = useCallback(() => {
    const el = previewRef.current;
    if (el === null) return;
    const dx = target.current.x - pos.current.x;
    const dy = target.current.y - pos.current.y;
    // Reduced motion: snap to the pointer, no trailing or tilt.
    const k = reduced.current ? 1 : 0.16;
    pos.current.x += dx * k;
    pos.current.y += dy * k;
    const tilt = reduced.current ? 0 : Math.max(-6, Math.min(6, dx * 0.06));
    // pos/target hold the preview's top-left corner (see moveTo).
    el.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0) rotate(${tilt}deg)`;
    if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) {
      raf.current = requestAnimationFrame(loop);
    } else {
      raf.current = null;
    }
  }, []);

  const moveTo = useCallback(
    (x: number, y: number): void => {
      // Sit right of the cursor so the hovered title stays readable; flip to the
      // left near the viewport edge. Adjusting the target lets the lerp glide across.
      let left = x + CURSOR_GAP;
      if (left + PREVIEW_W > window.innerWidth - 16)
        left = x - CURSOR_GAP - PREVIEW_W;
      const top = Math.min(
        Math.max(y - PREVIEW_H / 2, 8),
        window.innerHeight - PREVIEW_H - 8
      );
      target.current = { x: left, y: top };
      if (!placed.current) {
        // First appearance: start in place instead of flying in from 0,0.
        pos.current = { x: left, y: top };
        placed.current = true;
      }
      if (raf.current === null) raf.current = requestAnimationFrame(loop);
    },
    [loop]
  );

  useEffect(() => {
    return () => {
      if (raf.current !== null) cancelAnimationFrame(raf.current);
    };
  }, []);

  const onPointerMove = (e: React.PointerEvent): void => {
    if (e.pointerType !== "mouse") return;
    moveTo(e.clientX, e.clientY);
  };

  const onRowEnter =
    (i: number) =>
    (e: React.PointerEvent): void => {
      if (e.pointerType !== "mouse") return;
      moveTo(e.clientX, e.clientY);
      setActive(i);
    };

  const onRowFocus =
    (i: number) =>
    (e: React.FocusEvent<HTMLElement>): void => {
      if (!e.currentTarget.matches(":focus-visible")) return;
      const r = e.currentTarget.getBoundingClientRect();
      placed.current = false;
      // Anchor beside the row's kind/arrow column, clear of the title.
      moveTo(r.right - PREVIEW_W - 2 * CURSOR_GAP - 120, r.top + r.height / 2);
      setActive(i);
    };

  const hide = (): void => {
    setActive(null);
    placed.current = false;
  };

  const rowClass =
    "group/row grid grid-cols-[2rem_1fr_auto] text-ink items-center gap-4 py-6 outline-none transition-opacity duration-300 focus-visible:bg-surface md:grid-cols-[3rem_1fr_auto] md:py-7 hoverable:group-hover/list:opacity-40 hoverable:hover:!opacity-100";

  return (
    <div className="relative">
      <ul
        className="group/list border-t border-line"
        onPointerMove={onPointerMove}
        onPointerLeave={hide}
      >
        {work.map((item, i) => (
          <li key={item.title} className="reveal border-b border-line">
            {item.kind === "Website" ? (
              <a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className={rowClass}
                onPointerEnter={onRowEnter(i)}
                onFocus={onRowFocus(i)}
                onBlur={hide}
              >
                <RowInner item={item} index={i} />
              </a>
            ) : (
              <Link
                href={item.href}
                className={rowClass}
                onPointerEnter={onRowEnter(i)}
                onFocus={onRowFocus(i)}
                onBlur={hide}
              >
                <RowInner item={item} index={i} />
              </Link>
            )}
          </li>
        ))}
      </ul>

      {/* Floating cursor preview. Pointer-fine devices only. */}
      <div
        ref={previewRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-50 hidden will-change-transform hoverable:block"
        style={{ width: PREVIEW_W, height: PREVIEW_H }}
      >
        <div
          className={`relative h-full w-full overflow-hidden rounded-lg bg-surface shadow-[0_24px_60px_-20px_rgba(30,26,17,0.45)] transition-[opacity,transform] duration-300 ease-out ${
            active === null ? "scale-90 opacity-0" : "scale-100 opacity-100"
          }`}
        >
          {work.map((item, i) => (
            <Image
              key={item.image}
              src={item.image}
              alt=""
              fill
              sizes={`${PREVIEW_W}px`}
              className={`object-cover transition-opacity duration-200 ${
                active === i ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default WorkIndex;
