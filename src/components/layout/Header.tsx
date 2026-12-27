import Image from "next/image";
import Link from "next/link";
import type { Dictionary } from "@/lib/i18n/types";
import { primaryNavigation } from "@/lib/navigation";
import { localePath, type ArticleSlugPair } from "@/lib/routes";
import { DesktopNav } from "./DesktopNav";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileNav } from "./MobileNav";

export function Header({
  dict,
  articles,
}: {
  dict: Dictionary;
  /** Slug pairs of published articles, needed by the language switcher. */
  articles: ArticleSlugPair[];
}) {
  const locale = dict.locale;

  const entries = primaryNavigation(dict);

  return (
    <header className="sticky top-0 z-40 border-b border-line-soft bg-bg/85 backdrop-blur-md">
      <div className="shell flex h-16 items-center justify-between gap-6">
        <Link
          href={localePath("home", locale)}
          aria-label={dict.nav.homeAria}
          className="flex shrink-0 items-center gap-2.5"
        >
          <Image
            src="/assets/logo.png"
            alt=""
            width={28}
            height={28}
            className="rounded-[6px]"
            priority
          />
          <span className="font-display text-lg font-medium tracking-tight">
            {dict.common.brand}
          </span>
        </Link>

        <nav
          aria-label={dict.nav.ariaPrimary}
          className="hidden lg:block"
        >
          <DesktopNav entries={entries} />
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitcher
            current={locale}
            label={dict.common.languageLabel}
            articles={articles}
          />
        </div>

        <MobileNav
          entries={entries}
          locale={locale}
          articles={articles}
          openLabel={dict.common.menuOpen}
          closeLabel={dict.common.menuClose}
          languageLabel={dict.common.languageLabel}
          navLabel={dict.nav.ariaPrimary}
        />
      </div>
    </header>
  );
}
