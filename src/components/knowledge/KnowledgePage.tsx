import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";
import {
  breadcrumbJsonLd,
  collectionPageJsonLd,
  jsonLdDocument,
} from "@/lib/jsonld";
import { getArticles, toIndexEntry, type Article } from "@/lib/knowledge";
import { localePath } from "@/lib/routes";
import { SITE_URL } from "@/lib/site";
import { KnowledgeExplorer } from "./KnowledgeExplorer";
import { NoScriptStyles } from "./NoScriptStyles";

export function KnowledgePage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.knowledge;
  const articles = getArticles();
  const entries = articles.map((article) => toIndexEntry(article, dict));
  // The newest featured article leads; any others stay in the list.
  const featured = articles.find((article) => article.featured);
  const homeHref = localePath("home", locale);

  return (
    <>
      <NoScriptStyles />
      <section className="shell pt-10 sm:pt-12">
        <Breadcrumb
          homeHref={homeHref}
          homeLabel={dict.common.breadcrumbHome}
          currentLabel={dict.nav.knowledge}
        />
        <h1 className="mt-12 font-display text-[2.1rem] leading-[1.1] font-medium tracking-tight sm:mt-16 sm:text-5xl lg:text-6xl lg:leading-[1.06]">
          <span className="block">{t.titleLines[0]}</span>{" "}
          <span className="block text-ink-soft">{t.titleLines[1]}</span>
        </h1>
        <p className="mt-7 max-w-2xl text-lg leading-relaxed text-pretty text-ink-soft">
          {t.lede}
        </p>
        <div aria-hidden="true" className="scale-rule mt-12 sm:mt-16" />
      </section>

      <div className="shell border-t border-line-strong pb-24">
        <KnowledgeExplorer
          entries={entries}
          featuredId={featured?.id}
          featured={
            featured ? <FeaturedArticle article={featured} locale={locale} /> : null
          }
          dict={t}
        />
      </div>

      <JsonLd
        json={jsonLdDocument([
          collectionPageJsonLd({
            locale,
            name: t.titleLines.join(" "),
            description: t.lede,
            articles: entries.map((entry) => ({
              title: entry.title,
              url: `${SITE_URL}${entry.href}`,
            })),
          }),
          breadcrumbJsonLd([
            { name: dict.common.breadcrumbHome, url: `${SITE_URL}${homeHref}` },
            {
              name: dict.nav.knowledge,
              url: `${SITE_URL}${localePath("knowledge", locale)}`,
            },
          ]),
        ])}
      />
    </>
  );
}

function FeaturedArticle({
  article,
  locale,
}: {
  article: Article;
  locale: Locale;
}) {
  const dict = getDictionary(locale);
  const t = dict.knowledge;
  const entry = toIndexEntry(article, dict);
  const { cover } = article;

  return (
    <article className="group relative grid gap-x-12 gap-y-6 border-b border-line-strong py-12 sm:py-16 lg:grid-cols-[14rem_minmax(0,1fr)]">
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1.5 text-sm text-ink-faint lg:flex-col">
        <p className="w-full font-semibold text-gold">{t.featured}</p>
        <span className="text-ink-soft">{t.categories[entry.category]}</span>
        <time dateTime={entry.dateIso}>{entry.date}</time>
        <span>{entry.readingTime}</span>
      </div>
      <div>
        {cover ? (
          <Image
            src={cover.src}
            alt={article.translations[locale].coverAlt ?? ""}
            width={cover.width}
            height={cover.height}
            sizes="(min-width: 64rem) 56rem, 100vw"
            priority
            className="mb-8 h-auto w-full rounded-control border border-line"
          />
        ) : null}
        <h2 className="max-w-4xl font-display text-3xl leading-[1.14] font-medium tracking-tight text-balance wrap-break-word text-ink sm:text-[2.75rem]">
          <Link
            href={entry.href}
            className="transition-colors duration-200 group-hover:text-gold-soft after:absolute after:inset-0"
          >
            {entry.title}
          </Link>
        </h2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-pretty text-ink-soft">
          {entry.summary}
        </p>
        <p
          aria-hidden="true"
          className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-gold-soft"
        >
          {t.readArticle}
          <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
        </p>
      </div>
    </article>
  );
}
