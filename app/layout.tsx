import type { Metadata } from "next";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { siteSettings } from "@/data/site";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://musee-faience.example"),
  title: siteSettings.name,
  description: siteSettings.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="bg-ivory font-body text-ink antialiased">
        <div className="relative min-h-screen overflow-x-hidden">
          <div className="pointer-events-none absolute inset-0 bg-faience-grid opacity-[0.04]" />
          <div className="pointer-events-none absolute left-[-10rem] top-32 h-80 w-80 rounded-full bg-faience/10 blur-3xl" />
          <div className="pointer-events-none absolute right-[-8rem] top-[28rem] h-72 w-72 rounded-full bg-terracotta/10 blur-3xl" />
          <SiteHeader />
          <main className="relative">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
