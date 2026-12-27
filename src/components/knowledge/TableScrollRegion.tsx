"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

/**
 * Wraps a horizontally scrollable table. Shows a short hint only when content
 * actually overflows the visible width.
 */
export function TableScrollRegion({
  label,
  hint,
  children,
  className,
}: {
  label: string | undefined;
  hint: string;
  children: ReactNode;
  className: string;
}) {
  const regionRef = useRef<HTMLDivElement>(null);
  const [overflows, setOverflows] = useState(false);
  const hintId = label ? `table-hint--${label.replace(/\s+/g, "-").slice(0, 40)}` : undefined;

  useLayoutEffect(() => {
    const element = regionRef.current;
    if (!element) return;

    const check = () => {
      setOverflows(element.scrollWidth > element.clientWidth + 1);
    };
    check();

    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(check);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="my-9 max-w-[52rem]">
      {overflows && hintId ? (
        <p id={hintId} className="mb-2 text-xs leading-snug text-ink-faint">
          {hint}
        </p>
      ) : null}
      <div
        ref={regionRef}
        role="region"
        aria-label={label}
        aria-describedby={overflows && hintId ? hintId : undefined}
        tabIndex={0}
        className={className}
      >
        {children}
      </div>
    </div>
  );
}