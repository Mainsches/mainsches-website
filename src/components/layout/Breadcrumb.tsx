import Link from "next/link";
import { ChevronRight } from "lucide-react";

/** Visible breadcrumb (Home → optional parent → page), shared by all subpages. */
export function Breadcrumb({
  homeHref,
  homeLabel,
  parent,
  currentLabel,
}: {
  homeHref: string;
  homeLabel: string;
  parent?: { href: string; label: string };
  currentLabel: string;
}) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex items-center gap-1.5 text-xs text-ink-faint">
        <li>
          <Link
            href={homeHref}
            className="transition-colors duration-200 hover:text-ink"
          >
            {homeLabel}
          </Link>
        </li>
        {parent ? (
          <>
            <li aria-hidden="true">
              <ChevronRight className="size-3" />
            </li>
            <li>
              <Link
                href={parent.href}
                className="transition-colors duration-200 hover:text-ink"
              >
                {parent.label}
              </Link>
            </li>
          </>
        ) : null}
        <li aria-hidden="true">
          <ChevronRight className="size-3" />
        </li>
        <li
          aria-current="page"
          className={parent ? "min-w-0 truncate text-ink-soft" : "text-ink-soft"}
        >
          {currentLabel}
        </li>
      </ol>
    </nav>
  );
}
