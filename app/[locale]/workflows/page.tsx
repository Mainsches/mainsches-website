import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { WorkflowExplorer } from "@/components/home/WorkflowExplorer";
import { PageHero } from "@/components/layout/PageHero";
import { JsonLd } from "@/components/JsonLd";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getDictionary } from "@/lib/i18n";
import { isLocale } from "@/lib/i18n/config";
import {
  breadcrumbJsonLd,
  jsonLdDocument,
  softwareApplicationJsonLd,
} from "@/lib/jsonld";
import { localePath } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return pageMetadata({
    route: "workflows",
    locale,
    title: dict.meta.workflows.title,
    description: dict.meta.workflows.description,
  });
}

export default async function WorkflowsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const page = dict.workflowsPage;

  return (
    <>
      <PageHero
        label={page.heroLabel}
        title={page.heroTitle}
        lede={page.heroLede}
        homeHref={localePath("home", locale)}
        homeLabel={dict.common.breadcrumbHome}
        currentLabel={dict.nav.workflows}
      />

      {/* Clickable six-step order pipeline */}
      <section className="shell flex flex-col gap-10 py-16 sm:py-20">
        <Reveal>
          <SectionHeader
            label={page.flow.label}
            title={page.flow.title}
            lede={page.flow.lede}
          />
        </Reveal>
        <Reveal>
          <WorkflowExplorer dict={page.flow} />
        </Reveal>
      </section>

      {/* Examples */}
      <section className="border-t border-line">
        <div className="shell flex flex-col gap-10 py-16 sm:py-20">
          <Reveal>
            <SectionHeader
              label={page.heroLabel}
              title={page.examplesTitle}
              lede={page.examplesLede}
            />
          </Reveal>
          <div className="grid gap-4 lg:grid-cols-3">
            {page.examples.map((example, index) => (
              <Reveal key={example.title} delay={index * 0.05}>
                <article className="flex h-full flex-col gap-4 rounded-panel border border-line bg-raised p-6">
                  <h3 className="font-display text-lg font-medium text-ink">
                    {example.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-pretty text-ink-soft">
                    {example.body}
                  </p>
                  <ul className="mt-auto flex flex-col gap-2 rounded-card border border-line bg-inset p-4">
                    {example.steps.map((step) => (
                      <li
                        key={step}
                        className="font-mono text-xs leading-relaxed text-ink-soft"
                      >
                        {step}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <ButtonLink href={localePath("pilot", locale)}>
              {page.cta}
              <ArrowRight aria-hidden="true" className="size-4" />
            </ButtonLink>
            <Link
              href={localePath("useCases", locale)}
              className="inline-flex items-center gap-2 text-sm font-semibold text-gold-soft transition-colors duration-200 hover:text-gold"
            >
              {page.useCasesLink}
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <JsonLd
        json={jsonLdDocument([
          breadcrumbJsonLd([
            {
              name: dict.common.breadcrumbHome,
              url: `${SITE_URL}${localePath("home", locale)}`,
            },
            {
              name: dict.nav.workflows,
              url: `${SITE_URL}${localePath("workflows", locale)}`,
            },
          ]),
          softwareApplicationJsonLd(locale),
        ])}
      />
    </>
  );
}
