import type { Dictionary } from "@/lib/i18n/types";
import { LOCAL_AI_ANCHOR, localePath } from "@/lib/routes";

export interface NavLinkItem {
  href: string;
  label: string;
  /** Subtle gold emphasis. */
  accent?: boolean;
}

export interface NavGroupItem {
  label: string;
  children: NavLinkItem[];
}

export type NavEntry = NavLinkItem | NavGroupItem;

export function isNavGroup(entry: NavEntry): entry is NavGroupItem {
  return "children" in entry;
}

/** True when the current page is one of the group's direct links. */
export function isGroupActive(group: NavGroupItem, pathname: string): boolean {
  return group.children.some((item) => item.href === pathname);
}

/**
 * Single definition of the primary navigation, shared by the desktop header
 * and the mobile menu. Order here is display order.
 */
export function primaryNavigation(dict: Dictionary): NavEntry[] {
  const { locale, nav } = dict;

  return [
    {
      label: nav.product,
      children: [
        { href: localePath("product", locale), label: nav.productOverview },
        { href: localePath("workflows", locale), label: nav.workflows },
        { href: localePath("security", locale), label: nav.security },
        { href: localePath("useCases", locale), label: nav.useCases },
      ],
    },
    // Points to the home-page section until local AI has a page of its own.
    {
      href: `${localePath("home", locale)}#${LOCAL_AI_ANCHOR}`,
      label: nav.localAi,
    },
    { href: localePath("services", locale), label: nav.services },
    { href: localePath("pilot", locale), label: nav.pilot, accent: true },
  ];
}
