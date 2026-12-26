import type { LocalAiContent } from "@/lib/localAi/content/types";

/**
 * Real table on every screen size. Below `md` the rows stack; explicit roles
 * keep the table semantics that `display: block` would otherwise drop.
 */
export function ComparisonTable({
  dict,
}: {
  dict: LocalAiContent["comparison"];
}) {
  const cellClass =
    "block text-pretty md:table-cell md:w-[37%] md:py-5 md:align-top";

  return (
    <table role="table" className="block w-full text-left md:table">
      <caption className="sr-only">{dict.caption}</caption>
      <thead role="rowgroup" className="sr-only md:not-sr-only md:table-header-group">
        <tr role="row" className="md:border-b md:border-line-strong">
          <th
            role="columnheader"
            scope="col"
            className="pb-4 text-sm font-medium text-ink-faint"
          >
            {dict.criterionLabel}
          </th>
          <th
            role="columnheader"
            scope="col"
            className="pr-8 pb-4 font-display text-xl font-medium text-gold-soft"
          >
            {dict.localLabel}
          </th>
          <th
            role="columnheader"
            scope="col"
            className="pb-4 font-display text-xl font-medium text-ink"
          >
            {dict.cloudLabel}
          </th>
        </tr>
      </thead>
      <tbody role="rowgroup" className="block md:table-row-group">
        {dict.rows.map((row) => (
          <tr
            key={row.criterion}
            role="row"
            className="flex flex-col gap-3 border-t border-line py-5 first:border-t-0 md:table-row md:py-0 md:first:border-t-0"
          >
            <th
              role="rowheader"
              scope="row"
              className="block font-display text-base font-medium text-ink md:table-cell md:py-5 md:pr-8 md:align-top"
            >
              {row.criterion}
            </th>
            <td
              role="cell"
              className={`${cellClass} leading-relaxed text-ink-soft md:pr-8`}
            >
              <MobileLabel className="text-gold-soft">
                {dict.localLabel}
              </MobileLabel>
              {row.local}
            </td>
            <td
              role="cell"
              className={`${cellClass} leading-relaxed text-ink-soft`}
            >
              <MobileLabel className="text-ink">
                {dict.cloudLabel}
              </MobileLabel>
              {row.cloud}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Visual only: assistive technology already gets the column header. */
function MobileLabel({
  children,
  className,
}: {
  children: string;
  className: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`mb-0.5 block text-xs font-semibold md:hidden ${className}`}
    >
      {children}
    </span>
  );
}
