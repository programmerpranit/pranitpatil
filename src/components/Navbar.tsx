"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
import LocalTime from "./LocalTime";

const links = [
  {
    href: "/notes",
    label: "Notes",
    match: (p: string): boolean => p.startsWith("/notes"),
  },
  {
    href: "/about",
    label: "About",
    match: (p: string): boolean => p === "/about",
  },
];

const Navbar = (): JSX.Element => {
  const pathname = usePathname() ?? "/";

  return (
    <header className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-5 pb-6 pt-8 md:px-8 md:pt-10">
      <div className="flex items-baseline gap-4">
        <Link
          href="/"
          className="text-[17px] font-semibold tracking-tight text-ink"
        >
          Pranit Patil
        </Link>
        <LocalTime className="text-xs text-secondary max-sm:hidden" />
      </div>

      <nav aria-label="Main" className="flex items-center gap-6">
        {links.map((link) => {
          const active = link.match(pathname);
          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={active ? "page" : undefined}
              className={`text-[15px] transition-colors duration-200 hover:text-ink ${
                active
                  ? "text-ink underline decoration-primary decoration-2 underline-offset-[6px]"
                  : "text-secondary"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
};

export default Navbar;
