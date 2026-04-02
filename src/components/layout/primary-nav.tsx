"use client";

import { forwardRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

type PrimaryNavProps = {
  className?: string;
  revealProgress?: number;
};

const navItems = [
  { label: "Work", href: "/#projects" },
  { label: "Profile", href: "/profile" },
  { label: "About", href: "/about" },
];

export const PrimaryNav = forwardRef<HTMLElement, PrimaryNavProps>(
  function PrimaryNav({ className, revealProgress }, ref) {
    const pathname = usePathname();
    const isHome = pathname === "/";
    const navReveal = isHome ? revealProgress ?? 0 : 1;

    return (
      <nav
        aria-label="Primary"
        className={cn("obsidian-nav", className)}
        data-home-nav="true"
        ref={ref}
        style={{
          opacity: navReveal,
          pointerEvents: navReveal >= 0.96 ? "auto" : "none",
          transform: `translateY(${(1 - navReveal) * -10}px)`,
        }}
      >
        <Link className="obsidian-nav-brand" href="/">
          Luoooo yan.
        </Link>

        <div className="obsidian-nav-links">
          {navItems.map((item) => {
            const normalizedHref = item.href.split("#")[0] || "/";
            const isActive =
              item.href === "/#projects"
                ? pathname === "/"
                : pathname === normalizedHref;

            return (
              <Link
                key={item.label}
                aria-current={isActive ? "page" : undefined}
                className="obsidian-nav-link"
                href={item.href}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    );
  },
);
