import type { Dictionary } from "@/lib/i18n/types";
import type { ChartData } from "@/lib/knowledge/schema";

/**
 * Bar chart that is a data table at the same time: every row shows the exact
 * value next to a decorative bar, so no separate text alternative is needed.
 */
export function BenchmarkChart({
  chart,
  dict,
}: {
  chart: ChartData;
  dict: Dictionary;
}) {
  const t = dict.knowledge.article;
  const max = Math.max(...chart.data.map((item) => item.value));
  const format = new Intl.NumberFormat(
    dict.locale === "de" ? "de-CH" : "en-GB",
    { maximumFractionDigits: 2 },
  );

  return (
    <figure className="my-10 max-w-[52rem] border-y border-line-strong py-6">
      <table className="w-full border-collapse text-[0.95rem]">
        <caption className="mb-5 text-left font-display text-lg font-medium text-ink">
          {chart.title}
          {chart.better ? (
            <span className="block font-sans text-sm font-normal text-ink-faint">
              {chart.better === "higher" ? t.higherIsBetter : t.lowerIsBetter}
            </span>
          ) : null}
        </caption>
        <thead>
          <tr className="text-sm text-ink-faint">
            <th scope="col" className="pb-2 text-left font-normal">
              {t.chartItem}
            </th>
            <th scope="col" className="pb-2 text-right font-normal">
              {chart.unit}
            </th>
          </tr>
        </thead>
        <tbody>
          {chart.data.map((item) => (
            <tr key={item.label}>
              <th
                scope="row"
                className="w-full py-2.5 pr-5 text-left font-normal text-ink"
              >
                {item.label}
                <span aria-hidden="true" className="mt-1.5 block h-2 bg-surface">
                  <span
                    className="block h-full bg-gold"
                    style={{ width: `${max > 0 ? (item.value / max) * 100 : 0}%` }}
                  />
                </span>
              </th>
              <td className="py-2.5 text-right align-bottom font-mono text-ink tabular-nums">
                {format.format(item.value)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <figcaption className="mt-4 text-sm leading-relaxed text-ink-faint">
        {chart.note}
      </figcaption>
    </figure>
  );
}
