import {
  FileText,
  LayoutList,
  Mail,
  MessageSquareText,
  PenLine,
  Table2,
} from "lucide-react";
import type { LocalAiContent } from "@/lib/localAi/content/types";

const COLUMNS = [76, 220, 364] as const;
const INPUT_ICONS = [FileText, Mail, Table2] as const;
const OUTPUT_ICONS = [MessageSquareText, PenLine, LayoutList] as const;

/** Information flows down into the top layer, results leave the bottom one. */
const PATHS = [
  "M76 104 C76 150 196 128 196 184",
  "M220 104 L220 178",
  "M364 104 C364 150 244 128 244 184",
  "M174 256 C174 292 76 280 76 314",
  "M220 274 L220 314",
  "M266 256 C266 292 364 280 364 314",
] as const;

const layer = (y: number) =>
  `220,${y - 38} 312,${y} 220,${y + 38} 128,${y}`;

/**
 * Hero visual: business information, local processing, useful results.
 * Static SVG with CSS-only light pulses; ships no client JavaScript.
 */
export function LocalProcessingDiagram({
  dict,
}: {
  dict: LocalAiContent["hero"]["diagram"];
}) {
  return (
    <figure
      role="figure"
      aria-label={dict.ariaLabel}
      className="relative mx-auto w-full max-w-[31rem] rounded-panel border border-line-strong px-2 pt-7 pb-4 sm:px-5"
    >
      <span className="section-label absolute -top-2.5 left-6 bg-bg px-3">
        {dict.boundary}
      </span>
      {/* content-visibility pauses the pulses while the hero is off screen. */}
      <svg
        viewBox="0 0 440 396"
        className="block aspect-[440/396] w-full [content-visibility:auto]"
        fill="none"
      >
        {[236, 213].map((y) => (
          <polygon
            key={y}
            points={layer(y)}
            className="fill-bg stroke-gold/45"
            strokeWidth="1"
          />
        ))}
        <polygon
          points={layer(190)}
          className="fill-raised stroke-gold"
          strokeWidth="1.25"
        />
        <polygon
          points="220,176 254,190 220,204 186,190"
          className="fill-gold/15 stroke-gold/60"
          strokeWidth="1"
        />

        {PATHS.map((d, index) => (
          <g key={d} strokeLinecap="round">
            <path d={d} className="stroke-gold/30" strokeWidth="1" />
            <path
              d={d}
              pathLength={100}
              strokeDasharray="10 110"
              strokeDashoffset={10}
              className="animate-flow stroke-gold-soft motion-reduce:hidden"
              strokeWidth="1.75"
              // Results follow once the inputs have arrived.
              style={{
                animationDelay: `${(index % 3) * 0.35 + (index > 2 ? 2 : 0)}s`,
              }}
            />
          </g>
        ))}

        <text className="fill-ink font-sans text-[14px] font-medium">
          <tspan x="328" y="208">
            {dict.core[0]}
          </tspan>
          <tspan x="328" y="226">
            {dict.core[1]}
          </tspan>
        </text>

        {COLUMNS.map((x, index) => (
          <g key={x}>
            <Node
              x={x}
              y={36}
              icon={INPUT_ICONS[index]!}
              label={dict.inputs[index]!}
            />
            <Node
              x={x}
              y={338}
              icon={OUTPUT_ICONS[index]!}
              label={dict.outputs[index]!}
              result
            />
          </g>
        ))}
      </svg>
    </figure>
  );
}

function Node({
  x,
  y,
  icon: Icon,
  label,
  result = false,
}: {
  x: number;
  y: number;
  icon: typeof FileText;
  label: string;
  result?: boolean;
}) {
  return (
    <>
      <rect
        x={x - 23}
        y={y - 23}
        width="46"
        height="46"
        rx="12"
        className={
          result ? "fill-gold/10 stroke-gold/40" : "fill-raised stroke-line-strong"
        }
      />
      <Icon
        aria-hidden="true"
        x={x - 10}
        y={y - 10}
        width={20}
        height={20}
        strokeWidth={1.5}
        className={result ? "text-gold-soft" : "text-ink-soft"}
      />
      <text
        x={x}
        y={y + 44}
        textAnchor="middle"
        className="fill-ink-soft font-sans text-[14px]"
      >
        {label}
      </text>
    </>
  );
}
