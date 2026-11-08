"use client";

import React, { useEffect, useState } from "react";

const formatter = new Intl.DateTimeFormat("en-IN", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: "Asia/Kolkata",
});

// Rendered only after mount: a statically generated page would otherwise
// bake in the build time and cause a hydration mismatch.
const LocalTime = ({ className = "" }: { className?: string }): JSX.Element => {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = (): void => {
      setTime(formatter.format(new Date()));
    };
    tick();
    const id = window.setInterval(tick, 15_000);
    return () => {
      window.clearInterval(id);
    };
  }, []);

  return (
    <span className={`inline-flex items-center gap-2 font-mono ${className}`}>
      <span
        aria-hidden
        className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-primary"
      />
      <span>
        Mumbai{" "}
        <time suppressHydrationWarning className="tabular-nums">
          {time ?? "--:--"}
        </time>{" "}
        IST
      </span>
    </span>
  );
};

export default LocalTime;
