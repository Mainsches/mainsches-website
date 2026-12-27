import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import { localePath } from "@/lib/routes";

/** Informational privacy link; opens in a new tab so in-dialog forms keep their input. */
export function FormPrivacyNotice({
  locale,
  pre,
  linkLabel,
  post,
}: {
  locale: Locale;
  pre: string;
  linkLabel: string;
  post: string;
}) {
  return (
    <p className="text-sm leading-relaxed text-ink-soft">
      {pre}
      <Link
        href={localePath("privacy", locale)}
        target="_blank"
        rel="noopener noreferrer"
        className="text-gold-soft underline hover:text-gold"
      >
        {linkLabel}
      </Link>
      {post}
    </p>
  );
}