"use client";

import { useEffect } from "react";

// Scroll reveals for browsers without CSS scroll-driven animations.
// Chromium handles .reveal in CSS alone (animation-timeline: view()); this
// only switches on elsewhere, and never with reduced motion. Content is
// visible until this runs, so nothing depends on JavaScript.
const RevealObserver = (): null => {
  useEffect(() => {
    const supported =
      typeof CSS !== "undefined" && CSS.supports("animation-timeline: view()");
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (supported || reduced || !("IntersectionObserver" in window)) return;

    const root = document.documentElement;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    );

    const watch = (scope: ParentNode): void => {
      scope.querySelectorAll(".reveal:not(.in)").forEach((el) => {
        io.observe(el);
      });
    };

    root.classList.add("io-reveal");
    watch(document);

    // Client-side navigation swaps page content in; pick up new elements.
    const mo = new MutationObserver((records) => {
      for (const r of records) {
        r.addedNodes.forEach((node) => {
          if (!(node instanceof Element)) return;
          if (node.matches(".reveal:not(.in)")) io.observe(node);
          watch(node);
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      mo.disconnect();
      io.disconnect();
      root.classList.remove("io-reveal");
    };
  }, []);

  return null;
};

export default RevealObserver;
