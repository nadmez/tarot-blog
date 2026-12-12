import Link from "next/link";
import { notFound } from "next/navigation";
import { cardDetails } from "@/data/cardDetails";
import { tarotCardGroups } from "@/data/tarotCards";

const INDEX_CARDS = tarotCardGroups.flatMap((group) => group.cards);

function hasText(value) {
  return typeof value === "string" && value.trim() !== "";
}

function cardFor(slug) {
  return INDEX_CARDS.find((card) => card.slug === slug);
}

function detailFor(slug) {
  return cardDetails.find((entry) => entry.slug === slug);
}

function keywordsFor(entry) {
  if (!Array.isArray(entry.keywords)) {
    return [];
  }

  return entry.keywords
    .filter((keyword) => hasText(keyword))
    .map((keyword) => keyword.trim());
}

export function generateStaticParams() {
  return INDEX_CARDS.map((card) => ({ slug: card.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const card = cardFor(slug);

  if (!card) {
    return {};
  }

  return {
    title: `${card.name} Tarot Kartı Anlamı | Tarot Falı`,
    description: `${card.name} tarot kartının anlamını, ters yorumunu ve günlük soru önerisini Türkçe keşfedin.`,
  };
}

export default async function TarotCardDetailPage({ params }) {
  const { slug } = await params;
  const card = cardFor(slug);
  const entry = detailFor(slug);

  if (!card || !entry) {
    notFound();
  }

  const keywords = keywordsFor(entry);
  const hasImage = hasText(card.image);

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <Link
        href="/tarot/anlamlar"
        className="text-sm font-medium text-accent transition-colors hover:text-primary"
      >
        Tüm kart anlamlarına dön
      </Link>

      <h1 className="mt-6 font-heading text-3xl text-primary sm:text-4xl">
        {card.name}
      </h1>

      <div className="mt-6">
        {hasImage ? (
          <img
            src={card.image}
            alt={`${card.name} tarot kartı`}
            className="mx-auto block aspect-[2/3] w-full max-w-xs rounded-2xl object-cover"
          />
        ) : (
          <div
            aria-hidden="true"
            className="mx-auto flex aspect-[2/3] w-full max-w-xs items-center justify-center rounded-2xl border border-dashed border-accent/50 bg-accent/5 text-2xl text-accent/70"
          >
            ✦
          </div>
        )}
      </div>

      <div className="mt-10 flex flex-col gap-8">
        {keywords.length > 0 && (
          <section>
            <h2 className="font-heading text-2xl text-primary">
              Anahtar Kelimeler
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {keywords.map((keyword) => (
                <li
                  key={keyword}
                  className="rounded-full border border-primary/15 px-3 py-1 text-sm text-foreground/80"
                >
                  {keyword}
                </li>
              ))}
            </ul>
          </section>
        )}

        {hasText(entry.attributes) && (
          <section>
            <h2 className="font-heading text-2xl text-primary">Nitelikler</h2>
            <p className="mt-3 leading-relaxed text-foreground/80">
              {entry.attributes.trim()}
            </p>
          </section>
        )}

        <section>
          <h2 className="font-heading text-2xl text-primary">Genel Anlam</h2>
          <p className="mt-3 whitespace-pre-line leading-relaxed text-foreground/80">
            {entry.generalMeaning}
          </p>
        </section>

        <section>
          <h2 className="font-heading text-2xl text-primary">Ters Anlam</h2>
          <p className="mt-3 whitespace-pre-line leading-relaxed text-foreground/80">
            {entry.reversed}
          </p>
        </section>

        {hasText(entry.affirmation) && (
          <section>
            <h2 className="font-heading text-2xl text-primary">Olumlama</h2>
            <blockquote className="mt-3 rounded-r-xl border-l-4 border-accent bg-accent/10 px-4 py-3 italic text-foreground/85">
              {entry.affirmation.trim()}
            </blockquote>
          </section>
        )}

        {hasText(entry.journalingPrompt) && (
          <section>
            <h2 className="font-heading text-2xl text-primary">
              Günlük Sorusu
            </h2>
            <p className="mt-3 leading-relaxed text-foreground/80">
              {entry.journalingPrompt.trim()}
            </p>
          </section>
        )}
      </div>
    </div>
  );
}
