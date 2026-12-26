import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { UseCaseSwitcher } from "@/components/home/UseCaseSwitcher";
import { PageHero } from "@/components/layout/PageHero";
import { JsonLd } from "@/components/JsonLd";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getDictionary } from "@/lib/i18n";
import { isLocale } from "@/lib/i18n/config";
import { breadcrumbJsonLd, jsonLdDocument } from "@/lib/jsonld";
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
    route: "useCases",
    locale,
    title: dict.meta.useCases.title,
    description: dict.meta.useCases.description,
  });
}

export default async function UseCasesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const page = dict.useCasesPage;

  return (
    <>
      <PageHero
        label={page.heroLabel}
        title={page.heroTitle}
        lede={page.heroLede}
        homeHref={localePath("home", locale)}
        homeLabel={dict.common.breadcrumbHome}
        currentLabel={dict.nav.useCases}
      />

      {/* Use-case switcher for the publicly presented Hub scenarios */}
      <section className="shell flex flex-col gap-10 py-16 sm:py-20">
        <Reveal>
          <SectionHeader
            label={page.heroLabel}
            title={page.scenariosTitle}
            lede={page.scenariosLede}
          />
        </Reveal>
        <Reveal>
          <UseCaseSwitcher
            dict={page.switcher}
            plannedLabel={dict.common.inDevelopment}
          />
        </Reveal>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
          <ButtonLink href={localePath("pilot", locale)}>
            {page.cta}
            <ArrowRight aria-hidden="true" className="size-4" />
          </ButtonLink>
          <Link
            href={localePath("product", locale)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-gold-soft transition-colors duration-200 hover:text-gold"
          >
            {page.productLink}
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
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
              name: dict.nav.useCases,
              url: `${SITE_URL}${localePath("useCases", locale)}`,
            },
          ]),
        ])}
      />
    </>
  );
}
