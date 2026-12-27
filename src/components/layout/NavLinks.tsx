"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavLinkItem } from "@/lib/navigation";

/** Marks the current page, or the group that contains it. */
export const activeNavClass =
  "underline decoration-gold decoration-1 underline-offset-8";

/**
 * One navigation link. Section links carry a hash and therefore never match
 * the pathname, so only real pages receive aria-current.
 */
export function NavItemLink({
  item,
  className = "",
  onNavigate,
}: {
  item: NavLinkItem;
  className?: string;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const current = pathname === item.href;
  // Articles belong to their overview page.
  const active = current || pathname.startsWith(`${item.href}/`);

  const handleClick = () => {
    onNavigate?.();
    // Next.js ignores a link to the exact current URL, so a repeated section
    // link would not scroll back to its target.
    const { pathname, hash } = window.location;
    if (hash && item.href === `${pathname}${hash}`) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    }
  };

  const tone = item.accent
    ? "text-gold-soft hover:text-gold"
    : active
      ? "text-ink"
      : "text-ink-soft hover:text-ink";

  return (
    <Link
      href={item.href}
      aria-current={current ? "page" : active ? "true" : undefined}
      onClick={handleClick}
      className={`${className} ${tone} ${
        active ? activeNavClass : ""
      } transition-colors duration-200`}
    >
      {item.label}
    </Link>
  );
}
