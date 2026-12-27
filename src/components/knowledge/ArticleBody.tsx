import type { FootnoteDefinition, Nodes, Table } from "mdast";
import Image from "next/image";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import type { Dictionary } from "@/lib/i18n/types";
import type { Callout } from "@/lib/knowledge/config";
import type { ArticleTranslation } from "@/lib/knowledge";
import { plainText } from "@/lib/knowledge/markdown";
import { BenchmarkChart } from "./BenchmarkChart";
import { TableScrollRegion } from "./TableScrollRegion";

const linkClass =
  "text-ink underline decoration-gold-line decoration-1 underline-offset-4 transition-colors duration-200 hover:text-gold-soft hover:decoration-gold";

const headingClass = {
  2: "mt-14 mb-4 text-2xl sm:text-[1.75rem] sm:leading-tight",
  3: "mt-10 mb-3 text-xl",
  4: "mt-8 mb-2 text-lg",
} as const;

/** The line style differs per kind, so the distinction is not colour alone. */
const calloutClass: Record<Callout, string> = {
  definition: "border-l-2 border-solid border-ink-soft",
  measured: "border-l-4 border-solid border-gold",
  observation: "border-l-2 border-solid border-gold-deep",
  interpretation: "border-l-4 border-double border-ink-soft",
  hypothesis: "border-l-2 border-dashed border-ink-soft",
  limitation: "border-l-4 border-dotted border-gold-soft",
};

/** Prose measure of about 70 characters; tables and charts may run wider. */
const measure = "max-w-[41rem]";

/**
 * Renders the validated Markdown tree as React elements. There is no HTML
 * string involved, and node types without a case below render nothing.
 */
export function ArticleBody({
  body,
  dict,
}: {
  body: ArticleTranslation["body"];
  dict: Dictionary;
}) {
  const t = dict.knowledge.article;

  function children(node: { children: Nodes[] }): ReactNode {
    return node.children.map((child, index) => (
      <Fragment key={index}>{render(child)}</Fragment>
    ));
  }

  function render(node: Nodes): ReactNode {
    switch (node.type) {
      case "text":
        return node.value;
      case "emphasis":
        return <em>{children(node)}</em>;
      case "strong":
        return <strong className="font-semibold text-ink">{children(node)}</strong>;
      case "delete":
        return <del>{children(node)}</del>;
      case "break":
        return <br />;
      case "inlineCode":
        return (
          <code className="rounded-[4px] bg-surface px-1.5 py-0.5 font-mono text-[0.86em] wrap-anywhere text-ink">
            {node.value}
          </code>
        );

      case "link":
        return renderLink(node.url, children(node), node.data?.sourceNumber);

      case "footnoteReference":
        return (
          <sup className="ml-0.5 text-xs">
            <a
              id={node.data?.refId}
              href={`#note--${node.data?.number}`}
              aria-label={`${t.note} ${node.data?.number}`}
              className="scroll-mt-24 text-gold-soft hover:text-gold"
            >
              {node.data?.number}
            </a>
          </sup>
        );

      case "heading": {
        const depth = node.depth as 2 | 3 | 4;
        const Heading = `h${depth}` as const;
        const id = node.data?.id;
        return (
          <Heading
            id={id}
            className={`group scroll-mt-24 font-display font-medium tracking-tight text-pretty text-ink first:mt-0 ${measure} ${headingClass[depth]}`}
          >
            <a href={`#${id}`} className="hover:text-gold-soft">
              {children(node)}
            </a>
          </Heading>
        );
      }

      case "paragraph": {
        const only = node.children.length === 1 ? node.children[0] : undefined;
        if (only?.type === "image") return renderImage(only);
        return <p className={`my-5 text-pretty ${measure}`}>{children(node)}</p>;
      }

      case "list": {
        const items = node.children.map((item, index) => (
          <li key={index} className="pl-1.5 [&>ol]:my-2 [&>ul]:my-2">
            {item.children.map((child, i) =>
              // Tight lists carry their text directly, without paragraphs.
              child.type === "paragraph" && !node.spread && !item.spread ? (
                <Fragment key={i}>{children(child)}</Fragment>
              ) : (
                <Fragment key={i}>{render(child)}</Fragment>
              ),
            )}
          </li>
        ));
        const className = `my-5 flex flex-col gap-2 pl-6 marker:text-gold-deep ${measure}`;
        return node.ordered ? (
          <ol start={node.start ?? 1} className={`list-decimal ${className}`}>
            {items}
          </ol>
        ) : (
          <ul className={`list-disc ${className}`}>{items}</ul>
        );
      }

      case "blockquote": {
        const callout = node.data?.callout;
        if (callout) {
          return (
            <div
              role="note"
              aria-label={t.callouts[callout]}
              data-callout={callout}
              className={`my-8 bg-raised px-5 py-5 text-ink sm:px-6 [&>p]:my-3 [&>p:last-child]:mb-0 ${calloutClass[callout]} ${measure}`}
            >
              <span
                aria-hidden="true"
                className="block text-sm font-semibold text-gold-soft"
              >
                {t.callouts[callout]}
              </span>
              {children(node)}
            </div>
          );
        }
        return (
          <blockquote
            className={`my-8 border-l border-line-strong pl-6 text-ink [&>p]:my-3 ${measure}`}
          >
            {children(node)}
          </blockquote>
        );
      }

      case "thematicBreak":
        return <hr className={`my-12 border-line-strong ${measure}`} />;

      case "code":
        if (node.data?.chart) {
          return <BenchmarkChart chart={node.data.chart} dict={dict} />;
        }
        return (
          <pre
            tabIndex={0}
            className="my-7 max-w-full overflow-x-auto rounded-control border border-line bg-inset p-4 font-mono text-sm leading-relaxed text-ink sm:p-5"
          >
            <code>{node.value}</code>
          </pre>
        );

      case "table":
        return renderTable(node);

      default:
        return null;
    }
  }

  function renderLink(url: string, label: ReactNode, sourceNumber?: number) {
    if (sourceNumber) {
      return (
        <>
          {label}
          <a
            href={url}
            aria-label={`${t.source} ${sourceNumber}`}
            className="ml-0.5 font-mono text-[0.78em] whitespace-nowrap text-gold-soft hover:text-gold"
          >
            [{sourceNumber}]
          </a>
        </>
      );
    }
    if (url.startsWith("#")) {
      return (
        <a href={url} className={linkClass}>
          {label}
        </a>
      );
    }
    if (url.startsWith("/")) {
      return (
        <Link href={url} className={linkClass}>
          {label}
        </Link>
      );
    }
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClass}
      >
        {label}
        <span className="sr-only"> ({dict.common.externalLinkHint})</span>
      </a>
    );
  }

  function renderImage(node: Extract<Nodes, { type: "image" }>) {
    const asset = node.data?.asset;
    if (!asset) return null;
    return (
      <figure className="my-10 max-w-[52rem]">
        <Image
          src={asset.src}
          alt={node.alt ?? ""}
          width={asset.width}
          height={asset.height}
          sizes="(min-width: 64rem) 52rem, 100vw"
          className="h-auto w-full rounded-control border border-line"
        />
        {node.title ? (
          <figcaption className="mt-3 text-sm leading-relaxed text-ink-faint">
            {node.title}
          </figcaption>
        ) : null}
      </figure>
    );
  }

  function renderTable(node: Table) {
    const [head, ...rows] = node.children;
    const align = (column: number) =>
      node.align?.[column] === "right"
        ? "text-right tabular-nums"
        : node.align?.[column] === "center"
          ? "text-center"
          : "text-left";
    const caption = node.data?.caption;
    return (
      <TableScrollRegion
        label={caption}
        hint={t.tableScrollHint}
        className="table-scroll overflow-x-auto"
      >
        <table
          className={`w-full border-collapse text-[0.95rem] leading-relaxed ${(head?.children.length ?? 0) > 3 ? "min-w-[36rem]" : ""}`}
        >
          <caption className="mb-3 text-left text-sm text-ink-faint">
            {caption}
          </caption>
          <thead>
            <tr className="border-b border-line-strong">
              {head?.children.map((cell, column) => (
                <th
                  key={column}
                  scope="col"
                  className={`py-3 pr-6 align-bottom font-display font-medium text-ink last:pr-0 ${align(column)}`}
                >
                  {children(cell)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={index} className="border-b border-line">
                {row.children.map((cell, column) => (
                  <td
                    key={column}
                    className={`py-3.5 pr-6 align-top last:pr-0 ${column === 0 ? "text-ink" : ""} ${align(column)}`}
                  >
                    {children(cell)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </TableScrollRegion>
    );
  }

  return (
    <>
      <div className="text-[1.0625rem] leading-[1.75] text-ink-soft">
        {children(body.root)}
      </div>
      {body.footnotes.length > 0 ? (
        <section aria-labelledby="article--notes" className={`mt-14 ${measure}`}>
          <h2
            id="article--notes"
            className="font-display text-xl font-medium text-ink"
          >
            {t.notes}
          </h2>
          <ol className="mt-4 flex list-decimal flex-col gap-2 pl-5 text-sm leading-relaxed text-ink-soft marker:text-ink-faint">
            {body.footnotes.map((note, index) => (
              <li key={note.identifier} id={`note--${index + 1}`} className="scroll-mt-24 pl-1">
                {noteContent(note)}{" "}
                <a
                  href={`#noteref--${index + 1}`}
                  aria-label={t.backToText}
                  className="text-gold-soft hover:text-gold"
                >
                  ↩
                </a>
              </li>
            ))}
          </ol>
        </section>
      ) : null}
    </>
  );

  function noteContent(note: FootnoteDefinition) {
    return note.children.map((child, index) => (
      <Fragment key={index}>
        {child.type === "paragraph" && plainText(child)
          ? children(child)
          : render(child)}
      </Fragment>
    ));
  }
}
