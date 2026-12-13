import TarotAdviceTile from "@/components/TarotAdviceTile";
import { tarotCardGroups } from "@/data/tarotCards";
import { tarotAdviceBySlug } from "@/data/tarotAdvice";

export const metadata = {
  title: "Tarot Kart Tavsiyeleri | Tarot Falı",
  description:
    "78 tarot kartının her biri için kısa ve net bir tavsiye; Büyük Arkana'dan Tılsımlar'a kadar tüm kartların özünden çıkan pratik birer yol gösterici.",
};

export default function TarotAdvicePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <h1 className="font-heading text-3xl text-primary sm:text-4xl">
        Tarot Kart Tavsiyeleri
      </h1>

      <nav aria-label="Kart kategorileri" className="mt-6">
        <ul className="flex flex-wrap gap-2">
          {tarotCardGroups.map((group) => (
            <li key={group.id}>
              <a
                href={`#${group.id}`}
                className="inline-block rounded-full border border-primary/15 px-4 py-2 text-sm font-medium text-primary transition-colors hover:border-accent/60 hover:bg-accent/10"
              >
                {group.heading}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-10 flex flex-col gap-14">
        {tarotCardGroups.map((group) => (
          <section
            key={group.id}
            id={group.id}
            aria-labelledby={`${group.id}-heading`}
            className="scroll-mt-24"
          >
            <h2
              id={`${group.id}-heading`}
              className="font-heading text-2xl text-primary"
            >
              {group.heading}
            </h2>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
              {group.cards.map((card) => (
                <TarotAdviceTile
                  key={card.slug}
                  card={card}
                  advice={tarotAdviceBySlug[card.slug]}
                />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
