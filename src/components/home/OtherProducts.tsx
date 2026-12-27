import { ArrowUpRight } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/types";
import { PRODUCT_LINKS } from "@/lib/site";
import { SectionHeader } from "@/components/ui/SectionHeader";

type OtherDict = Dictionary["home"]["otherProducts"];

/**
 * Deliberately subordinate section: the three additional products appear only
 * here, with name, type, one-liner, and their verified existing target links.
 */
export function OtherProducts({
  dict,
  externalHint,
}: {
  dict: OtherDict;
  externalHint: string;
}) {
  const cards = [
    {
      name: "Mainsches AI",
      description: dict.mainschesAi,
      tag: dict.mobileAppTag,
      link: null,
    },
    {
      name: "SwipeSort",
      description: dict.swipeSort,
      tag: dict.mobileAppTag,
      link: { href: PRODUCT_LINKS.swipeSortPlayStore, label: dict.swipeSortCta },
    },
    {
      name: "ID Radar",
      description: dict.idRadar,
      tag: dict.webAppTag,
      link: { href: PRODUCT_LINKS.idRadarSite, label: dict.idRadarCta },
    },
  ];

  return (
    <section id="other-products" className="border-t border-line bg-bg-deep">
      <div className="shell flex flex-col gap-10 py-20 sm:py-24">
        <SectionHeader title={dict.title} lede={dict.lede} />

        <div className="grid gap-4 md:grid-cols-3">
          {cards.map((card) => (
            <article
              key={card.name}
              className="flex h-full flex-col gap-3 rounded-panel border border-line bg-raised p-6"
            >
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="font-display text-lg font-medium text-ink">
                  {card.name}
                </h3>
                <span className="font-mono text-[0.62rem] tracking-wider text-ink-faint uppercase">
                  {card.tag}
                </span>
              </div>
              <p className="flex-1 text-sm leading-relaxed text-pretty text-ink-soft">
                {card.description}
              </p>
              {card.link ? (
                <a
                  href={card.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-gold-soft transition-colors duration-200 hover:text-gold"
                >
                  {card.link.label}
                  <ArrowUpRight aria-hidden="true" className="size-3.5" />
                  <span className="sr-only"> ({externalHint})</span>
                </a>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
