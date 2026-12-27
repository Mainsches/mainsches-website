import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { HubConsole } from "@/components/home/HubConsole";
import { LocalIntelligenceVisual } from "@/components/home/LocalIntelligenceVisual";
import { OtherProducts } from "@/components/home/OtherProducts";
import { JsonLd } from "@/components/JsonLd";
import { ButtonLink } from "@/components/ui/Button";
import { FaqList } from "@/components/ui/FaqList";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getDictionary } from "@/lib/i18n";
import { isLocale } from "@/lib/i18n/config";
import {
  faqJsonLd,
  jsonLdDocument,
  softwareApplicationJsonLd,
} from "@/lib/jsonld";
import { LOCAL_AI_ANCHOR, localePath } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return pageMetadata({
    route: "home",
    locale,
    title: dict.meta.home.title,
    description: dict.meta.home.description,
  });
}

const textLinkClass =
  "inline-flex items-center gap-2 text-sm font-semibold text-gold-soft transition-colors duration-200 hover:text-gold";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const home = dict.home;
  const localAiHref = `${localePath("services", locale)}#${LOCAL_AI_ANCHOR}`;

  return (
    <>
      {/* 1 — Hero: brand and conviction */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,175,55,0.07),transparent_55%)]"
        />
        <div className="shell relative grid items-center gap-6 pt-16 pb-16 sm:gap-12 sm:pt-20 sm:pb-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-8 lg:pt-16 lg:pb-16 xl:gap-10">
          <div className="max-w-3xl">
            <p className="section-label flex items-center gap-3">
              <span className="label-rule" aria-hidden="true" />
              {home.hero.eyebrow}
            </p>
            <h1 className="mt-5 font-display text-4xl font-medium tracking-tight text-balance sm:text-6xl sm:leading-[1.05]">
              {home.hero.titlePre}{" "}
              <span className="text-gold">{home.hero.titleGold}</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-ink-soft">
              {home.hero.lede}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={localePath("product", locale)}>
                {home.hero.ctaPrimary}
                <ArrowRight aria-hidden="true" className="size-4" />
              </ButtonLink>
              <ButtonLink href={localAiHref} variant="secondary">
                {home.hero.ctaSecondary}
              </ButtonLink>
            </div>
          </div>

          <Reveal delay={0.1} className="min-w-0">
            <LocalIntelligenceVisual dict={home.heroDiagram} />
          </Reveal>
        </div>
      </section>

      {/* 2 — What local AI makes possible */}
      <section
        id={LOCAL_AI_ANCHOR}
        className="scroll-mt-6 border-t border-line"
      >
        <div className="shell flex flex-col gap-12 py-20 sm:py-24">
          <Reveal>
            <SectionHeader
              label={home.localAi.label}
              title={home.localAi.title}
              lede={home.localAi.lede}
            />
          </Reveal>
          <div className="grid gap-8 md:grid-cols-3">
            {home.localAi.examples.map((example, index) => (
              <Reveal key={example.area} delay={index * 0.06}>
                <article className="h-full border-t border-gold-line pt-6">
                  <p className="font-mono text-[0.66rem] tracking-wider text-gold uppercase">
                    {example.area}
                  </p>
                  <h3 className="mt-3 font-display text-lg font-medium text-balance text-ink">
                    {example.question}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-pretty text-ink-soft">
                    {example.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
          <div>
            <Link href={localePath("localAi", locale)} className={textLinkClass}>
              {home.localAi.pageLink}
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3 — Mainsches Hub with the interactive demo */}
      <section id="mainsches-hub" className="border-t border-line">
        <div className="shell flex flex-col gap-10 py-20 sm:py-24">
          <Reveal>
            <div className="flex flex-col gap-5">
              <SectionHeader label={home.hub.label} title={home.hub.title} />
              <p className="max-w-2xl font-display text-xl text-balance text-ink sm:text-2xl">
                {home.hub.tagline}
              </p>
              <p className="max-w-2xl leading-relaxed text-pretty text-ink-soft sm:text-lg">
                {home.hub.lede}
              </p>
              <p className="max-w-2xl text-xs leading-relaxed text-ink-faint">
                {home.hub.statusNote}
              </p>
            </div>
          </Reveal>

          <Reveal>
            <HubConsole
              dict={home.console}
              conceptDemoLabel={dict.common.conceptDemo}
            />
          </Reveal>

          <div className="flex flex-col gap-5">
            <p className="max-w-3xl font-display text-lg leading-relaxed text-balance text-ink-soft">
              {home.hub.visionNote}
            </p>
            <div className="flex flex-wrap gap-x-8 gap-y-3">
              <Link href={localePath("product", locale)} className={textLinkClass}>
                {home.hub.productLink}
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
              <Link href={localePath("pilot", locale)} className={textLinkClass}>
                {home.hub.pilotLink}
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4 — Consulting: the direct way in for businesses */}
      <section className="border-t border-line">
        <div className="shell py-20 sm:py-24">
          <Reveal>
            <div className="relative overflow-hidden rounded-panel border border-gold-line bg-raised p-8 sm:p-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(212,175,55,0.1),transparent_55%)]"
              />
              <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                <SectionHeader
                  label={home.consulting.label}
                  title={home.consulting.title}
                  lede={home.consulting.lede}
                />
                <div className="flex shrink-0 flex-col items-start gap-4">
                  <ButtonLink href={localAiHref}>
                    {home.consulting.cta}
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </ButtonLink>
                  <Link href={localePath("services", locale)} className={textLinkClass}>
                    {home.consulting.allServicesLink}
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5 — FAQ (visible; matching FAQPage JSON-LD below) */}
      <section className="border-t border-line">
        <div className="shell flex flex-col gap-10 py-20 sm:py-24">
          <Reveal>
            <SectionHeader label={home.faq.label} title={home.faq.title} />
          </Reveal>
          <Reveal>
            <FaqList items={home.faq.items} />
          </Reveal>
        </div>
      </section>

      {/* 6 — Other products by Mainsches (deliberately last before footer) */}
      <OtherProducts
        dict={home.otherProducts}
        externalHint={dict.common.externalLinkHint}
      />

      <JsonLd
        json={jsonLdDocument([
          softwareApplicationJsonLd(locale),
          faqJsonLd(home.faq.items),
        ])}
      />
    </>
  );
}
