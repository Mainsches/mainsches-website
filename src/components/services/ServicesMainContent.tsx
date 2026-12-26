"use client";

import { useCallback, useRef, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { ServicesEnquiryDialog } from "@/components/services/ServicesEnquiryDialog";
import { ButtonLink } from "@/components/ui/Button";
import { FaqList } from "@/components/ui/FaqList";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/types";
import type { ServiceInterest } from "@/lib/services/schema";
import { localePath, SERVICE_OFFER_ANCHORS } from "@/lib/routes";

export function ServicesMainContent({
  dict,
  locale,
}: {
  dict: Dictionary;
  locale: Locale;
}) {
  const page = dict.servicesPage;
  const [interest, setInterest] = useState<ServiceInterest | "">("");
  const [selectedServiceTitle, setSelectedServiceTitle] = useState("");
  const [formSessionKey, setFormSessionKey] = useState(0);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const handleDialogClosed = useCallback(() => {
    lastTriggerRef.current?.focus();
  }, []);

  function openEnquiry(
    offer: (typeof page.offers)[number],
    trigger: HTMLButtonElement,
  ) {
    lastTriggerRef.current = trigger;
    setInterest(offer.id as ServiceInterest);
    setSelectedServiceTitle(offer.title);
    setFormSessionKey((key) => key + 1);
  }

  return (
    <>
      <section className="shell flex flex-col gap-10 py-16 sm:py-20">
        <Reveal>
          <SectionHeader label={page.heroLabel} title={page.offersTitle} />
        </Reveal>
        <div className="flex w-full flex-col gap-4">
          {page.offers.map((offer, index) => (
            <Reveal key={offer.id} delay={index * 0.05}>
              <article
                id={
                  SERVICE_OFFER_ANCHORS[
                    offer.id as keyof typeof SERVICE_OFFER_ANCHORS
                  ] ?? undefined
                }
                className={`scroll-mt-24 rounded-panel border p-6 sm:p-7 ${
                  offer.featured
                    ? "border-gold-line bg-gold-tint"
                    : "border-line bg-raised"
                }`}
              >
                <div className="flex flex-col gap-4 lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-start lg:gap-8">
                  <div className="flex min-w-0 flex-col gap-3">
                    <p
                      className={`font-mono text-xs tracking-wider ${
                        offer.featured ? "text-gold" : "text-ink-faint"
                      }`}
                    >
                      {offer.number}
                    </p>
                    <h3 className="font-display text-xl font-medium text-ink">
                      {offer.title}
                    </h3>
                    <p className="max-w-prose leading-relaxed text-pretty text-ink-soft">
                      {offer.purpose}
                    </p>
                  </div>
                  <div className="flex min-w-0 flex-col gap-4">
                    <ul className="flex flex-col gap-2">
                      {offer.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 text-sm text-ink-soft"
                        >
                          <Check
                            aria-hidden="true"
                            className="mt-0.5 size-4 shrink-0 text-gold"
                          />
                          {point}
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-col gap-3 border-t border-line-soft pt-4 lg:mt-auto">
                      <p className="text-sm text-ink-soft">
                        {page.priceOnRequest}
                      </p>
                      <button
                        type="button"
                        onClick={(event) =>
                          openEnquiry(offer, event.currentTarget)
                        }
                        className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-gold-soft transition-colors duration-200 hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                      >
                        {offer.cta}
                        <ArrowRight aria-hidden="true" className="size-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-line">
        <div className="shell flex flex-col gap-10 py-16 sm:py-20">
          <Reveal>
            <SectionHeader label="FAQ" title={page.faqTitle} />
          </Reveal>
          <Reveal>
            <FaqList items={page.faq} />
          </Reveal>
        </div>
      </section>

      <ServicesEnquiryDialog
        page={page}
        locale={locale}
        interest={interest}
        onInterestChange={setInterest}
        selectedServiceTitle={selectedServiceTitle}
        formSessionKey={formSessionKey}
        onClosed={handleDialogClosed}
      />

      <section className="border-t border-line">
        <div className="shell py-16 sm:py-20">
          <Reveal>
            <div className="relative overflow-hidden rounded-panel border border-gold-line bg-raised p-8 sm:p-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(212,175,55,0.1),transparent_55%)]"
              />
              <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-xl">
                  <SectionHeader
                    label={page.heroLabel}
                    title={page.pilotPanelTitle}
                    lede={page.pilotPanelLede}
                  />
                </div>
                <ButtonLink href={localePath("pilot", locale)}>
                  {page.pilotPanelCta}
                  <ArrowRight aria-hidden="true" className="size-4" />
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
