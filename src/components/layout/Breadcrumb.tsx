import Link from "next/link";
import { ChevronRight } from "lucide-react";

/** Visible breadcrumb (Home → page), shared by all subpage headers. */
export function Breadcrumb({
  homeHref,
  homeLabel,
  currentLabel,
}: {
  homeHref: string;
  homeLabel: string;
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
        <li aria-hidden="true">
          <ChevronRight className="size-3" />
        </li>
        <li aria-current="page" className="text-ink-soft">
          {currentLabel}
        </li>
      </ol>
    </nav>
  );
}
