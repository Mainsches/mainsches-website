import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";
import { articleJsonLd, breadcrumbJsonLd, jsonLdDocument } from "@/lib/jsonld";
import {
  articlePaths,
  formatDate,
  formatReadingTime,
  getArticleBySlug,
  getArticles,
  relatedArticles,
  toIndexEntry,
} from "@/lib/knowledge";
import type { ArticleType } from "@/lib/knowledge/config";
import { serviceHref, serviceLabel } from "@/lib/knowledge/links";
import type { TocEntry } from "@/lib/knowledge/markdown";
import { TITLE_SUFFIX } from "@/lib/knowledge/schema";
import { localePath } from "@/lib/routes";
import { articleMetadata } from "@/lib/seo";
import { ORG_NAME, PRODUCT_NAME, SITE_URL } from "@/lib/site";
import { ArticleBody } from "./ArticleBody";
import { NoScriptStyles } from "./NoScriptStyles";
import { ShareActions } from "./ShareActions";

const TECHNICAL_TYPES: ArticleType[] = ["benchmark", "evaluation", "experiment"];

const textLinkClass =
  "text-ink underline decoration-gold-line underline-offset-4 transition-colors duration-200 hover:text-gold-soft hover:decoration-gold";

/** All pages of one language folder. Everything else in it is a 404. */
export function articleStaticParams(locale: Locale) {
  return getArticles().map((article) => ({
    locale,
    slug: article.translations[locale].slug,
  }));
}

export function buildArticleMetadata(slug: string, locale: Locale): Metadata {
  const article = getArticleBySlug(slug, locale);
  if (!article) return {};
  const text = article.translations[locale];
  return articleMetadata({
    slugs: {
      de: article.translations.de.slug,
      en: article.translations.en.slug,
    },
    locale,
    title: `${text.seoTitle ?? text.title}${TITLE_SUFFIX}`,
    headline: text.title,
    description: text.description,
    publishedAt: article.publishedAt,
    updatedAt: article.updatedAt,
    section: getDictionary(locale).knowledge.categories[article.category],
    tags: article.tags.map((tag) => tag[locale]),
  });
}

export function ArticlePage({ slug, locale }: { slug: string; locale: Locale }) {
  const article = getArticleBySlug(slug, locale);
  if (!article) notFound();

  const dict = getDictionary(locale);
  const t = dict.knowledge.article;
  const text = article.translations[locale];
  const { cover, sources, benchmark } = article;
  const homeHref = localePath("home", locale);
  const overviewHref = localePath("knowledge", locale);
  const url = `${SITE_URL}${articlePaths(article)[locale]}`;
  const related = relatedArticles(article, getArticles());
  const showUpdated =
    article.updatedAt !== undefined && article.updatedAt !== article.publishedAt;
  const category = dict.knowledge.categories[article.category];

  return (
    <>
      <NoScriptStyles />
      <article className="reading-area shell pt-10 pb-24 sm:pt-12">
        <div aria-hidden="true" className="reading-progress" />
        <Breadcrumb
          homeHref={homeHref}
          homeLabel={dict.common.breadcrumbHome}
          parent={{ href: overviewHref, label: dict.nav.knowledge }}
          currentLabel={text.title}
        />

        <header className="mt-12 sm:mt-16">
          <p className="text-sm font-semibold text-gold">{category}</p>
          <h1 className="mt-4 max-w-4xl font-display text-[2.1rem] leading-[1.12] font-medium tracking-tight text-balance wrap-break-word hyphens-auto sm:text-5xl sm:hyphens-manual lg:text-[3.5rem] lg:leading-[1.08]">
            {text.title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-pretty text-ink-soft sm:text-xl sm:leading-relaxed">
            {text.summary}
          </p>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-1.5 text-sm text-ink-faint">
            <span>
              {t.by} <span className="text-ink-soft">{ORG_NAME}</span>
            </span>
            <span>
              {t.published}{" "}
              <time dateTime={article.publishedAt}>
                {formatDate(article.publishedAt, locale)}
              </time>
            </span>
            {showUpdated ? (
              <span>
                {t.updated}{" "}
                <time dateTime={article.updatedAt}>
                  {formatDate(article.updatedAt!, locale)}
                </time>
              </span>
            ) : null}
            <span>{formatReadingTime(text.readingMinutes, dict)}</span>
          </div>
        </header>

        {cover ? (
          <Image
            src={cover.src}
            alt={text.coverAlt ?? ""}
            width={cover.width}
            height={cover.height}
            sizes="(min-width: 74rem) 74rem, 100vw"
            priority
            className="mt-12 h-auto w-full rounded-control border border-line"
          />
        ) : null}

        <div className="mt-12 grid gap-x-16 gap-y-10 border-t border-line-strong pt-10 lg:grid-cols-[14rem_minmax(0,1fr)] lg:pt-12">
          <aside>
            {text.body.toc.length > 0 ? (
              <TableOfContents entries={text.body.toc} label={t.contents} />
            ) : null}
          </aside>

          <div className="min-w-0">
            {text.keyFindings ? (
              <section
                aria-labelledby="article--key-findings"
                className="mb-12 max-w-[41rem] border-b border-line-strong pb-10"
              >
                <h2
                  id="article--key-findings"
                  className="font-display text-xl font-medium text-ink"
                >
                  {t.keyFindings}
                </h2>
                <ul className="mt-5 flex list-disc flex-col gap-3 pl-5 text-[1.0625rem] leading-relaxed text-ink marker:text-gold">
                  {text.keyFindings.map((finding) => (
                    <li key={finding} className="pl-1.5 text-pretty">
                      {finding}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {benchmark ? (
              <section
                aria-labelledby="article--environment"
                className="mb-12 max-w-[41rem]"
              >
                <h2
                  id="article--environment"
                  className="font-display text-xl font-medium text-ink"
                >
                  {t.environment}
                </h2>
                <dl className="mt-4 border-t border-line text-[0.95rem]">
                  {[
                    ...benchmark.environment.map((row) => ({
                      label: row.label[locale],
                      value: row.value[locale],
                    })),
                    {
                      label: t.testedOn,
                      value: formatDate(benchmark.testedOn, locale),
                    },
                  ].map((row) => (
                    <div
                      key={row.label}
                      className="grid gap-x-6 border-b border-line py-3 sm:grid-cols-[12rem_minmax(0,1fr)]"
                    >
                      <dt className="text-ink-faint">{row.label}</dt>
                      <dd className="wrap-break-word text-ink">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            ) : null}

            <ArticleBody body={text.body} dict={dict} />

            {sources.length > 0 ? (
              <ClosingSection id="article--sources" title={t.sources}>
                <ol className="flex list-decimal flex-col gap-3 pl-5 text-sm leading-relaxed text-ink-soft marker:font-mono marker:text-ink-faint">
                  {sources.map((source) => (
                    <li
                      key={source.id}
                      id={`source--${source.id}`}
                      className="scroll-mt-24 pl-1.5"
                    >
                      {source.publisher[locale]}:{" "}
                      <a
                        href={source.url[locale]}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={textLinkClass}
                      >
                        {source.title[locale]}
                        <span className="sr-only">
                          {" "}
                          ({dict.common.externalLinkHint})
                        </span>
                      </a>
                      , {t.accessed} {formatDate(source.accessed, locale)}
                    </li>
                  ))}
                </ol>
              </ClosingSection>
            ) : null}

            <ClosingSection id="article--share" title={t.share}>
              <ShareActions url={url} title={text.title} dict={t} />
              {article.linkedinUrl ? (
                <a
                  href={article.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-2 inline-block text-sm ${textLinkClass}`}
                >
                  {t.discussLinkedIn}
                  <span className="sr-only"> ({dict.common.externalLinkHint})</span>
                </a>
              ) : null}
            </ClosingSection>

            {article.services.length > 0 || article.product ? (
              <ClosingSection id="article--services" title={t.services}>
                <ul className="flex flex-col gap-3">
                  {article.services.map((service) => (
                    <li key={service}>
                      <Link
                        href={serviceHref(service, locale)}
                        className={textLinkClass}
                      >
                        {serviceLabel(service, dict)}
                      </Link>
                    </li>
                  ))}
                  {article.product ? (
                    <li>
                      <Link
                        href={localePath("product", locale)}
                        className={textLinkClass}
                      >
                        {PRODUCT_NAME}
                      </Link>{" "}
                      <span className="text-sm text-ink-faint">
                        ({dict.common.inDevelopment})
                      </span>
                    </li>
                  ) : null}
                </ul>
              </ClosingSection>
            ) : null}

            {related.length > 0 ? (
              <ClosingSection id="article--related" title={t.related}>
                <ul className="flex flex-col gap-6">
                  {related
                    .map((other) => toIndexEntry(other, dict))
                    .map((entry) => (
                      <li key={entry.id}>
                        <Link
                          href={entry.href}
                          className="font-display text-lg font-medium text-pretty text-ink transition-colors duration-200 hover:text-gold-soft"
                        >
                          {entry.title}
                        </Link>
                        <p className="mt-1 text-sm text-ink-faint">
                          {dict.knowledge.categories[entry.category]}
                          {", "}
                          {entry.readingTime}
                        </p>
                      </li>
                    ))}
                </ul>
              </ClosingSection>
            ) : null}
          </div>
        </div>
      </article>

      <JsonLd
        json={jsonLdDocument([
          articleJsonLd({
            locale,
            slug,
            technical: TECHNICAL_TYPES.includes(article.type),
            title: text.title,
            description: text.description,
            section: category,
            keywords: article.tags.map((tag) => tag[locale]),
            publishedAt: article.publishedAt,
            updatedAt: article.updatedAt,
            coverSrc: cover?.src,
            citations: sources.map((source) => ({
              name: source.title[locale],
              url: source.url[locale],
            })),
          }),
          breadcrumbJsonLd([
            { name: dict.common.breadcrumbHome, url: `${SITE_URL}${homeHref}` },
            { name: dict.nav.knowledge, url: `${SITE_URL}${overviewHref}` },
            { name: text.title, url },
          ]),
        ])}
      />
    </>
  );
}

function ClosingSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={id}
      className="mt-14 max-w-[41rem] border-t border-line pt-8"
    >
      <h2 id={id} className="mb-5 font-display text-xl font-medium text-ink">
        {title}
      </h2>
      {children}
    </section>
  );
}

/** Collapsible on small screens, sticky beside the text on large ones. */
function TableOfContents({
  entries,
  label,
}: {
  entries: TocEntry[];
  label: string;
}) {
  const list = (
    <ol className="flex flex-col gap-1 text-sm leading-snug">
      {entries.map((entry) => (
        <li key={entry.id} className={entry.depth === 3 ? "pl-4" : ""}>
          <a
            href={`#${entry.id}`}
            className="block py-1.5 text-pretty text-ink-soft transition-colors duration-200 hover:text-gold-soft"
          >
            {entry.text}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <nav
        aria-label={label}
        className="sticky top-24 hidden max-h-[calc(100dvh-8rem)] overflow-y-auto lg:block"
      >
        <p className="mb-3 text-sm font-semibold text-ink">{label}</p>
        {list}
      </nav>
      <nav aria-label={label} className="lg:hidden">
        <details className="group border-b border-line pb-4">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between font-medium text-ink [&::-webkit-details-marker]:hidden">
            {label}
            <ChevronDown
              aria-hidden="true"
              className="size-4 text-ink-faint transition-transform duration-200 group-open:rotate-180"
            />
          </summary>
          <div className="pt-2">{list}</div>
        </details>
      </nav>
    </>
  );
}
