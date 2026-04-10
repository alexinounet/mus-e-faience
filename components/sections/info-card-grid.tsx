type CardItem = {
  title: string;
  description: string;
};

type InfoCardGridProps = {
  items: CardItem[];
  columns?: 2 | 3 | 4;
};

export function InfoCardGrid({ items, columns = 3 }: InfoCardGridProps) {
  const columnsClass =
    columns === 4 ? "lg:grid-cols-4" : columns === 2 ? "lg:grid-cols-2" : "lg:grid-cols-3";

  return (
    <div className={`grid gap-5 sm:grid-cols-2 ${columnsClass}`}>
      {items.map((item) => (
        <article
          key={item.title}
          className="rounded-[1.75rem] border border-faience/10 bg-white p-6 shadow-card"
        >
          <h3 className="font-display text-2xl text-ink">{item.title}</h3>
          <p className="mt-3 text-sm leading-7 text-ink/70">{item.description}</p>
        </article>
      ))}
    </div>
  );
}
