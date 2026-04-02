import type { ReactNode } from "react";
import type { Metadata } from "next";

import "./globals.css";

import Footer from "@/components/Footer";
import { SiteShell } from "@/components/layout/site-shell";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} | ${siteConfig.role}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
};

type RootLayoutProps = Readonly<{
  children: ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="zh-CN">
      <body className="font-sans antialiased">
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <SiteShell>{children}</SiteShell>
        <Footer />
      </body>
    </html>
  );
}
