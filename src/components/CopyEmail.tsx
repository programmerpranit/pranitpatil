"use client";

import React, { useEffect, useState } from "react";

const CopyEmail = ({ email }: { email: string }): JSX.Element => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => {
      setCopied(false);
    }, 1800);
    return () => {
      window.clearTimeout(id);
    };
  }, [copied]);

  const copy = (): void => {
    void navigator.clipboard?.writeText(email).then(() => {
      setCopied(true);
    });
  };

  return (
    // Resets the global `button` rule (pill, white text, 50px line-height).
    <button
      type="button"
      onClick={copy}
      className="rounded-md border border-line !px-3 font-mono text-xs !leading-8 !tracking-normal text-secondary transition-colors duration-200 hover:border-ink hover:text-ink"
    >
      <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
    </button>
  );
};

export default CopyEmail;
