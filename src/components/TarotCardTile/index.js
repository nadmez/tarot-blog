export default function TarotCardTile({ card }) {
  const { slug, name, meaning, image } = card;
  const hasImage = typeof image === "string" && image.trim() !== "";
  const hasMeaning = typeof meaning === "string" && meaning.trim() !== "";

  return (
    <article className="rounded-2xl border border-primary/10 bg-white/50 p-2.5">
      <a
        href={`/tarot/anlamlar/${slug}`}
        className="group block"
        aria-label={`${name} tarot kartı`}
      >
        {hasImage ? (
          <img
            src={image}
            alt={`${name} tarot kartı`}
            loading="lazy"
            className="aspect-[2/3] w-full rounded-xl object-cover transition duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_10px_24px_rgba(59,31,66,0.18)]"
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex aspect-[2/3] w-full items-center justify-center rounded-xl border border-dashed border-accent/50 bg-accent/5 text-2xl text-accent/70"
          >
            ✦
          </div>
        )}
        <h3
          id={slug}
          className="mt-3 px-1 font-heading text-sm text-primary sm:text-base"
        >
          {name}
        </h3>
      </a>
      {hasMeaning && (
        <p className="mt-1.5 px-1 pb-1 text-sm leading-relaxed text-foreground/75">
          {meaning}
        </p>
      )}
    </article>
  );
}
