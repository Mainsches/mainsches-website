"use client";

import { useEffect, useRef, useState } from "react";
import {
  BookOpenText,
  ChevronDown,
  FileText,
  ListChecks,
  Mail,
  MessageSquareText,
  Ruler,
  Workflow,
} from "lucide-react";
import type {
  ApplicationExampleId,
  ApplicationsContent,
} from "@/lib/localAi/content/types";

const ICONS: Record<ApplicationExampleId, typeof FileText> = {
  documents: FileText,
  knowledge: BookOpenText,
  email: Mail,
  extraction: ListChecks,
  administration: Workflow,
  assistants: MessageSquareText,
  technical: Ruler,
};

/**
 * One markup, two layouts: an accordion on small screens, a list with a
 * detail panel from `lg`. Exactly one example is open. All examples are in
 * the server HTML, and a <noscript> style opens them without JavaScript.
 */
export function ApplicationExplorer({ dict }: { dict: ApplicationsContent }) {
  const [active, setActive] = useState(0);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const mounted = useRef(false);

  // Closing a long panel above can push the chosen heading out of view.
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    const trigger = triggerRefs.current[active];
    if (trigger && trigger.getBoundingClientRect().top < 72) {
      trigger.scrollIntoView({ block: "start" });
    }
  }, [active]);

  return (
    <div className="grid border-t border-line lg:grid-cols-[21rem_1fr] lg:grid-rows-[repeat(7,auto)_1fr] lg:gap-x-14 lg:border-t-0">
      <noscript>
        <style>{`[data-application-panel]{display:block;grid-column:auto;grid-row:auto}`}</style>
      </noscript>
      {dict.items.map((item, index) => {
        const open = index === active;
        const Icon = ICONS[item.id];
        return [
          <h3
            key={`${item.id}-trigger`}
            className="border-b border-line lg:col-start-1"
          >
            <button
              ref={(element) => {
                triggerRefs.current[index] = element;
              }}
              type="button"
              id={`application-${item.id}`}
              aria-expanded={open}
              aria-disabled={open || undefined}
              aria-controls={`application-panel-${item.id}`}
              onClick={() => setActive(index)}
              className={`flex w-full scroll-mt-20 items-center gap-4 py-4 text-left font-display text-lg font-medium transition-colors duration-200 ${
                open
                  ? "text-ink"
                  : "cursor-pointer text-ink-soft hover:text-ink"
              }`}
            >
              <Icon
                aria-hidden="true"
                strokeWidth={1.5}
                className={`size-5 shrink-0 ${open ? "text-gold" : "text-ink-faint"}`}
              />
              <span className="flex-1">{item.title}</span>
              <ChevronDown
                aria-hidden="true"
                strokeWidth={1.5}
                className={`size-4 shrink-0 transition-[rotate] duration-200 ${
                  open
                    ? "rotate-180 text-gold lg:-rotate-90"
                    : "text-ink-faint lg:-rotate-90"
                }`}
              />
            </button>
          </h3>,
          <div
            key={`${item.id}-panel`}
            id={`application-panel-${item.id}`}
            role="region"
            aria-labelledby={`application-${item.id}`}
            data-application-panel
            // Not the hidden attribute: Tailwind's !important rule for it would
            // beat the <noscript> style above.
            className={`${open ? "" : "hidden"} animate-console-in border-b border-line pt-3 pb-8 lg:col-start-2 lg:row-span-8 lg:row-start-1 lg:border-b-0 lg:pt-4 lg:pb-0`}
          >
            <ol className="flex flex-col">
              <Stage label={dict.problemLabel} text={item.problem} />
              <Stage label={dict.processLabel} text={item.process} />
              <Stage label={dict.outcomeLabel} text={item.outcome} last />
            </ol>
          </div>,
        ];
      })}
    </div>
  );
}

function Stage({
  label,
  text,
  last = false,
}: {
  label: string;
  text: string;
  last?: boolean;
}) {
  return (
    <li className="relative pb-8 pl-9 last:pb-0 lg:pb-11 lg:pl-12">
      {last ? null : (
        <span
          aria-hidden="true"
          className="absolute top-3 bottom-[-0.75rem] left-[5px] w-px bg-gold-line"
        />
      )}
      <span
        aria-hidden="true"
        className={`absolute top-1.5 left-0 size-[11px] rounded-full border border-gold ${
          last ? "bg-gold" : "bg-bg"
        }`}
      />
      <p className="text-sm font-semibold text-gold-soft">{label}</p>
      <p
        className={`mt-1.5 max-w-xl text-pretty ${
          last
            ? "font-display text-xl leading-snug text-ink lg:text-2xl"
            : "leading-relaxed text-ink-soft lg:text-lg"
        }`}
      >
        {text}
      </p>
    </li>
  );
}
