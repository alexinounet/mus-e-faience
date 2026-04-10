import Link from "next/link";

import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  compact?: boolean;
};

export function Logo({ className, compact = false }: LogoProps) {
  return (
    <Link
      href="/"
      className={cn("inline-flex items-center gap-3 text-ink", className)}
      aria-label="Retour à l'accueil du Musée International de la Faïence"
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-faience/20 bg-faience/10">
        <svg
          viewBox="0 0 64 64"
          className="h-7 w-7 text-faience"
          aria-hidden="true"
        >
          <path
            d="M32 10c7 0 13 5 13 12v6c0 2 1 4 2 5 3 2 5 5 5 9 0 7-6 12-13 12H25c-7 0-13-5-13-12 0-4 2-7 5-9 1-1 2-3 2-5v-6c0-7 6-12 13-12Z"
            fill="currentColor"
            opacity="0.18"
          />
          <path
            d="M22 26c4-4 16-4 20 0M24 35c3 3 13 3 16 0M31 14v8"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </span>
      <span className="flex flex-col">
        <span className="font-display text-xl leading-none tracking-[0.08em]">
          {compact ? "MIF" : "Musée International de la Faïence"}
        </span>
        {!compact ? (
          <span className="text-xs uppercase tracking-[0.28em] text-ink/60">
            Strasbourg
          </span>
        ) : null}
      </span>
    </Link>
  );
}
