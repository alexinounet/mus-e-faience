type QuoteBlockProps = {
  quote: string;
  author: string;
  role: string;
};

export function QuoteBlock({ quote, author, role }: QuoteBlockProps) {
  return (
    <section className="mx-auto max-w-5xl px-4 py-16 text-center sm:px-6 lg:px-8">
      <div className="rounded-[2rem] border border-faience/10 bg-white p-10 shadow-card">
        <p className="font-display text-3xl leading-tight text-ink sm:text-4xl">{quote}</p>
        <p className="mt-6 text-sm uppercase tracking-[0.3em] text-faience/75">{author}</p>
        <p className="mt-2 text-sm text-ink/60">{role}</p>
      </div>
    </section>
  );
}
