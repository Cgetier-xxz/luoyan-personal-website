"use client";

import type { ReactNode } from "react";

import { usePathname } from "next/navigation";

import { Navbar } from "@/components/layout/navbar";

type SiteShellProps = Readonly<{
  children: ReactNode;
}>;

export function SiteShell({ children }: SiteShellProps) {
  const pathname = usePathname();
  const isImmersiveHome = pathname === "/";

  if (isImmersiveHome) {
    return <main id="main-content">{children}</main>;
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-28" id="main-content">
        {children}
      </main>
    </div>
  );
}
