import Link from "next/link";
import { ArrowRight, Laptop, Network, PcCase, Server } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { ButtonLink } from "@/components/ui/Button";
import { FaqList } from "@/components/ui/FaqList";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";
import { breadcrumbJsonLd, faqJsonLd, jsonLdDocument } from "@/lib/jsonld";
import { getLocalAiContent } from "@/lib/localAi/content";
import { ASSESSMENT_ANCHOR, LOCAL_AI_ANCHOR, localePath } from "@/lib/routes";
import { SITE_URL } from "@/lib/site";
import { ApplicationExplorer } from "./ApplicationExplorer";
import { Assessment } from "./Assessment";
import { ComparisonTable } from "./ComparisonTable";
import { LocalProcessingDiagram } from "./LocalProcessingDiagram";

const textLinkClass =
  "inline-flex items-center gap-2 text-sm font-semibold text-gold-soft transition-colors duration-200 hover:text-gold";

/** Rising steps: each hardware class starts a little higher than the last. */
const STEP_OFFSETS = ["lg:mt-24", "lg:mt-12", ""] as const;
const STEP_ICONS = [Laptop, PcCase, Server] as const;

export function LocalAiPage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const page = getLocalAiContent(locale);
  const { hero, definition, comparison, hardware, expertise } = page;
  const homeHref = localePath("home", locale);
  const consultingHref = `${localePath("services", locale)}#${LOCAL_AI_ANCHOR}`;
  const assessmentHref = `#${ASSESSMENT_ANCHOR}`;

  return (
    <>
      {/* 1 — Hero */}
      <section className="overflow-hidden">
        <div className="shell pt-10 pb-16 sm:pt-12 sm:pb-20">
          <Breadcrumb
            homeHref={homeHref}
            homeLabel={dict.common.breadcrumbHome}
            currentLabel={dict.nav.localAi}
          />
          <div className="mt-10 grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:gap-12">
            <div>
              <h1 className="font-display text-[2.6rem] leading-[1.06] font-medium tracking-tight sm:text-6xl xl:text-7xl xl:leading-[1.04]">
                <span className="block">{hero.titleLines[0]}</span>{" "}
                <span className="block">{hero.titleLines[1]}</span>{" "}
                <span className="block text-gold">{hero.titleLines[2]}</span>
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-pretty text-ink-soft">
                {hero.lede}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href={assessmentHref}>
                  {hero.ctaPrimary}
                  <ArrowRight aria-hidden="true" className="size-4" />
                </ButtonLink>
                <ButtonLink href={consultingHref} variant="secondary">
                  {hero.ctaSecondary}
                </ButtonLink>
              </div>
            </div>
            <LocalProcessingDiagram dict={hero.diagram} />
          </div>
        </div>
      </section>

      {/* 2 — Definition */}
      <section className="border-t border-line">
        <div className="shell py-20 sm:py-24">
          <Reveal>
            <SectionHeader label={definition.label} title={definition.title} />
            <p className="mt-8 max-w-4xl font-display text-xl leading-snug text-pretty text-ink sm:text-2xl lg:text-[1.75rem]">
              {definition.lead}
            </p>
          </Reveal>
          <Reveal className="mt-14 grid gap-x-16 gap-y-10 md:grid-cols-2">
            {definition.blocks.map((block) => (
              <div key={block.title}>
                <h3 className="font-display text-lg font-medium text-ink">
                  {block.title}
                </h3>
                <p className="mt-2 leading-relaxed text-pretty text-ink-soft">
                  {block.body}
                </p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 3 — Local versus cloud */}
      <section id="comparison" className="border-t border-line bg-bg-deep">
        <div className="shell flex flex-col gap-12 py-20 sm:py-24">
          <Reveal>
            <SectionHeader
              label={comparison.label}
              title={comparison.title}
              lede={comparison.lede}
            />
          </Reveal>
          <ComparisonTable dict={comparison} />
          <Reveal className="grid gap-10 border-t border-line-strong pt-10 md:grid-cols-2 md:gap-16">
            {comparison.summary.map((side) => (
              <div key={side.title}>
                <h3 className="font-display text-xl font-medium text-ink">
                  {side.title}
                </h3>
                <dl className="mt-4 flex flex-col gap-4 leading-relaxed text-pretty">
                  <div>
                    <dt className="text-sm font-semibold text-gold-soft">
                      {comparison.strengthsLabel}
                    </dt>
                    <dd className="mt-0.5 text-ink-soft">{side.strengths}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-semibold text-ink">
                      {comparison.limitsLabel}
                    </dt>
                    <dd className="mt-0.5 text-ink-soft">{side.limits}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </Reveal>
          <Reveal>
            <div className="border-l-2 border-gold pl-6 sm:pl-8">
              <h3 className="font-display text-xl font-medium text-ink sm:text-2xl">
                {comparison.hybrid.title}
              </h3>
              <p className="mt-3 max-w-3xl leading-relaxed text-pretty text-ink-soft sm:text-lg">
                {comparison.hybrid.body}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4 — Applications */}
      <section id="applications" className="border-t border-line">
        <div className="shell flex flex-col gap-12 py-20 sm:py-24">
          <Reveal>
            <SectionHeader
              label={page.applications.label}
              title={page.applications.title}
              lede={page.applications.lede}
            />
          </Reveal>
          <ApplicationExplorer dict={page.applications} />
        </div>
      </section>

      {/* 5 — Hardware */}
      <section id="hardware" className="border-t border-line">
        <div className="shell py-20 sm:py-24">
          <Reveal>
            <SectionHeader
              label={hardware.label}
              title={hardware.title}
              lede={hardware.lede}
            />
          </Reveal>
          <ol className="mt-12 grid gap-12 lg:mt-4 lg:grid-cols-3 lg:gap-0">
            {hardware.steps.map((item, index) => {
              const Icon = STEP_ICONS[index]!;
              return (
                <li
                  key={item.title}
                  className={`border-t border-gold-line pt-6 lg:border-l lg:pr-8 lg:pb-10 lg:pl-7 lg:last:border-r ${STEP_OFFSETS[index]}`}
                >
                  <Icon
                    aria-hidden="true"
                    strokeWidth={1.25}
                    className="size-8 text-gold"
                  />
                  <h3 className="mt-5 font-display text-xl font-medium text-balance text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-pretty text-ink-soft">
                    {item.body}
                  </p>
                  <HardwareFacts
                    className="mt-5 flex flex-col gap-4"
                    tasksLabel={hardware.tasksLabel}
                    noteLabel={hardware.noteLabel}
                    tasks={item.tasks}
                    note={item.note}
                  />
                </li>
              );
            })}
          </ol>
          <div className="mt-12 grid gap-6 border-y border-gold-line py-8 lg:mt-0 lg:grid-cols-3 lg:gap-0">
            <div className="lg:pr-8 lg:pl-7">
              <Network
                aria-hidden="true"
                strokeWidth={1.25}
                className="size-8 text-gold"
              />
              <h3 className="mt-5 font-display text-xl font-medium text-ink">
                {hardware.hybrid.title}
              </h3>
              <p className="mt-2 leading-relaxed text-pretty text-ink-soft">
                {hardware.hybrid.body}
              </p>
            </div>
            <HardwareFacts
              className="flex flex-col gap-4 lg:col-span-2 lg:grid lg:grid-cols-2 lg:gap-0 lg:pt-13 lg:*:pr-8 lg:*:pl-7"
              tasksLabel={hardware.tasksLabel}
              noteLabel={hardware.noteLabel}
              tasks={hardware.hybrid.tasks}
              note={hardware.hybrid.note}
            />
          </div>

          <Reveal className="mt-16">
            <h3 className="font-display text-xl font-medium text-ink sm:text-2xl">
              {hardware.factorsTitle}
            </h3>
            <dl className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-5">
              {hardware.factors.map((factor) => (
                <div key={factor.title}>
                  <dt className="font-medium text-ink">{factor.title}</dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-pretty text-ink-soft">
                    {factor.body}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* 6 — Assessment */}
      <section
        id={ASSESSMENT_ANCHOR}
        className="scroll-mt-6 border-t border-line bg-bg-deep"
      >
        <div className="shell flex flex-col gap-10 py-20 sm:py-24">
          <SectionHeader
            label={page.assessment.label}
            title={page.assessment.title}
            lede={page.assessment.lede}
          />
          <Assessment
            dict={page.assessment}
            locale={locale}
            servicesPage={dict.servicesPage}
            productHref={localePath("product", locale)}
          />
        </div>
      </section>

      {/* 7 — Expertise */}
      <section id="expertise" className="border-t border-line">
        <div className="shell grid gap-14 py-20 sm:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-20">
          <Reveal>
            <SectionHeader
              label={expertise.label}
              title={expertise.title}
              lede={expertise.lede}
            />
            <div className="mt-8">
              <Link href={localePath("services", locale)} className={textLinkClass}>
                {expertise.servicesLink}
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </Reveal>
          <Reveal>
            <ol className="divide-y divide-line border-y border-line">
              {expertise.services.map((service, index) => (
                <li
                  key={service.title}
                  className="grid grid-cols-[3rem_1fr] py-6 sm:grid-cols-[4.5rem_1fr]"
                >
                  <span
                    aria-hidden="true"
                    className="font-display text-2xl leading-tight font-medium text-gold"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-medium text-ink">
                      {service.title}
                    </h3>
                    <p className="mt-2 leading-relaxed text-pretty text-ink-soft">
                      {service.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal className="lg:col-span-2">
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-20">
              <h3 className="font-display text-2xl font-medium tracking-tight text-balance text-ink sm:text-3xl">
                {expertise.hub.title}
              </h3>
              <div>
                <p className="leading-relaxed text-pretty text-ink-soft sm:text-lg">
                  {expertise.hub.body}
                </p>
                <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
                  <Link href={localePath("product", locale)} className={textLinkClass}>
                    {expertise.hubLink}
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                  <Link href={localePath("useCases", locale)} className={textLinkClass}>
                    {expertise.useCasesLink}
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8 — FAQ (visible; matching FAQPage JSON-LD below) */}
      <section id="faq" className="border-t border-line">
        <div className="shell flex flex-col gap-10 py-20 sm:py-24">
          <Reveal>
            <SectionHeader label={page.faq.label} title={page.faq.title} />
          </Reveal>
          <Reveal>
            <FaqList items={page.faq.items} />
          </Reveal>
        </div>
      </section>

      {/* 9 — Conversion */}
      <section className="border-t border-line">
        <div className="shell flex flex-col gap-8 py-20 sm:py-28 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <SectionHeader
            label={page.closing.label}
            title={page.closing.title}
            lede={page.closing.lede}
          />
          <div className="flex shrink-0 flex-col items-start gap-5">
            <ButtonLink href={consultingHref}>
              {page.closing.cta}
              <ArrowRight aria-hidden="true" className="size-4" />
            </ButtonLink>
            <a href={assessmentHref} className={textLinkClass}>
              {page.closing.assessmentLink}
              <ArrowRight aria-hidden="true" className="size-4" />
            </a>
          </div>
        </div>
      </section>

      <JsonLd
        json={jsonLdDocument([
          breadcrumbJsonLd([
            {
              name: dict.common.breadcrumbHome,
              url: `${SITE_URL}${homeHref}`,
            },
            {
              name: dict.nav.localAi,
              url: `${SITE_URL}${localePath("localAi", locale)}`,
            },
          ]),
          faqJsonLd(page.faq.items),
        ])}
      />
    </>
  );
}

function HardwareFacts({
  tasksLabel,
  noteLabel,
  tasks,
  note,
  className,
}: {
  tasksLabel: string;
  noteLabel: string;
  tasks: string;
  note: string;
  className: string;
}) {
  return (
    <dl className={`text-sm leading-relaxed text-pretty ${className}`}>
      <div>
        <dt className="font-semibold text-gold-soft">{tasksLabel}</dt>
        <dd className="mt-0.5 text-ink-soft">{tasks}</dd>
      </div>
      <div>
        <dt className="font-semibold text-ink">{noteLabel}</dt>
        <dd className="mt-0.5 text-ink-soft">{note}</dd>
      </div>
    </dl>
  );
}
