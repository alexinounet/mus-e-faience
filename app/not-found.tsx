import Link from "next/link";

export default function NotFound() {
  return (
    <div className="content-grid py-24">
      <div className="mx-auto max-w-2xl rounded-[2rem] border border-faience/10 bg-white p-10 text-center shadow-card">
        <p className="text-xs uppercase tracking-[0.3em] text-faience/80">404</p>
        <h1 className="mt-4 font-display text-5xl text-ink">Page introuvable</h1>
        <p className="mt-4 text-base leading-8 text-ink/72">
          Le contenu recherché n&rsquo;est pas disponible ou a été déplacé.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-full bg-faience px-5 py-3 text-sm font-semibold text-white transition hover:bg-faience/90"
        >
          Retour à l&rsquo;accueil
        </Link>
      </div>
    </div>
  );
}
