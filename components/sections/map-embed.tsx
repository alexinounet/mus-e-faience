type MapEmbedProps = {
  title?: string;
};

export function MapEmbed({ title = "Plan d'accès du musée" }: MapEmbedProps) {
  return (
    <div className="overflow-hidden rounded-[1.75rem] border border-faience/10 bg-white shadow-card">
      <iframe
        title={title}
        src="https://www.openstreetmap.org/export/embed.html?bbox=7.677%2C48.579%2C7.725%2C48.601&layer=mapnik&marker=48.590%2C7.703"
        className="h-[420px] w-full border-0"
        loading="lazy"
      />
    </div>
  );
}
