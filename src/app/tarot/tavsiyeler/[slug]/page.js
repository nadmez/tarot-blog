import Link from "next/link";
import { redirect } from "next/navigation";
import { adviceDetails } from "@/data/adviceDetails";
import { tarotAdviceBySlug } from "@/data/tarotAdvice";
import { tarotCardGroups } from "@/data/tarotCards";

const INDEX_CARDS = tarotCardGroups.flatMap((group) => group.cards);

function hasText(value) {
  return typeof value === "string" && value.trim() !== "";
}

function cardFor(slug) {
  return INDEX_CARDS.find((card) => card.slug === slug);
}

function detailFor(slug) {
  return adviceDetails.find((entry) => entry.slug === slug);
}

function questionsFor(entry) {
  if (!Array.isArray(entry.questions)) {
    return [];
  }

  return entry.questions
    .filter((question) => hasText(question))
    .map((question) => question.trim());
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
    title: `${card.name} Tavsiyesi | Tarot Falı`,
    description: `${card.name} tarot kartının tavsiyesini, ters geldiğinde sunduğu rehberliği ve düşündüren soruları keşfedin.`,
  };
}

export default async function TarotAdviceDetailPage({ params }) {
  const { slug } = await params;
  const card = cardFor(slug);
  const entry = detailFor(slug);

  if (!card || !entry) {
    redirect("/tarot/tavsiyeler");
  }

  const hasImage = hasText(card.image);
  const shortAdvice = hasText(tarotAdviceBySlug[slug])
    ? tarotAdviceBySlug[slug].trim()
    : null;
  const questions = questionsFor(entry);

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <Link
        href="/tarot/tavsiyeler"
        className="text-sm font-medium text-accent transition-colors hover:text-primary"
      >
        Tüm kart tavsiyelerine dön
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

      {shortAdvice && (
        <blockquote className="mt-8 rounded-r-xl border-l-4 border-accent bg-accent/10 px-4 py-3 text-base leading-relaxed text-foreground/85">
          {shortAdvice}
        </blockquote>
      )}

      <div className="mt-10 flex flex-col gap-8">
        <section>
          <h2 className="font-heading text-2xl text-primary">
            Kartın Tavsiyesi
          </h2>
          <p className="mt-3 whitespace-pre-line leading-relaxed text-foreground/80">
            {entry.uprightAdvice}
          </p>
        </section>

        <section>
          <h2 className="font-heading text-2xl text-primary">
            Ters Geldiğinde
          </h2>
          <p className="mt-3 whitespace-pre-line leading-relaxed text-foreground/80">
            {entry.reversedAdvice}
          </p>
        </section>

        {questions.length > 0 && (
          <section>
            <h2 className="font-heading text-2xl text-primary">
              Düşündüren Sorular
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-foreground/80">
              {questions.map((question) => (
                <li key={question}>{question}</li>
              ))}
            </ul>
          </section>
        )}
      </div>

      <div className="mt-10 border-t border-primary/10 pt-6">
        <Link
          href={`/tarot/anlamlar/${card.slug}`}
          className="text-sm font-medium text-accent transition-colors hover:text-primary"
        >
          {card.name} kartının anlamını incele
        </Link>
      </div>
    </div>
  );
}
