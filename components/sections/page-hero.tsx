import Image from "next/image";
import Link from "next/link";

import type { ImageAsset } from "@/lib/types";

type Action = {
  href: string;
  label: string;
  variant?: "primary" | "secondary";
};

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description: string;
  image: ImageAsset;
  actions?: Action[];
  compact?: boolean;
};

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  actions,
  compact = false,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-faience/10 bg-ink text-white">
      <div className="absolute inset-0">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority
          className="object-cover opacity-35"
          sizes="100vw"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/30" />

      <div
        className={`relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 ${
          compact ? "lg:py-20" : "lg:py-28"
        }`}
      >
        <div className="max-w-3xl animate-fade-up">
          {eyebrow ? (
            <p className="text-xs uppercase tracking-[0.34em] text-sand">{eyebrow}</p>
          ) : null}
          <h1 className="mt-4 font-display text-5xl leading-tight sm:text-6xl">{title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/80">{description}</p>

          {actions?.length ? (
            <div className="mt-8 flex flex-wrap gap-3">
              {actions.map((action) => (
                <Link
                  key={action.href}
                  href={action.href}
                  className={
                    action.variant === "secondary"
                      ? "rounded-full border border-white/30 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                      : "rounded-full bg-terracotta px-5 py-3 text-sm font-semibold text-white transition hover:bg-terracotta/90"
                  }
                >
                  {action.label}
                </Link>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
