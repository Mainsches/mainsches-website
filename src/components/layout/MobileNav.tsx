"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { isGroupActive, isNavGroup, type NavEntry } from "@/lib/navigation";
import type { ArticleSlugPair } from "@/lib/routes";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { NavItemLink, activeNavClass } from "./NavLinks";
import { onDesktopChange } from "./breakpoint";

const itemClass =
  "w-full rounded-card px-4 py-3 font-display text-2xl font-medium";

/**
 * Mobile navigation using the native <dialog> element: focus trapping,
 * Escape handling, and inert background come from the platform. Escape
 * closes an expanded group first, then the dialog.
 */
export function MobileNav({
  entries,
  locale,
  articles,
  openLabel,
  closeLabel,
  languageLabel,
  navLabel,
}: {
  entries: NavEntry[];
  locale: Locale;
  articles: ArticleSlugPair[];
  openLabel: string;
  closeLabel: string;
  languageLabel: string;
  navLabel: string;
}) {
  const pathname = usePathname();
  const groupId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const groupTriggerRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [groupOpen, setGroupOpen] = useState(false);

  const show = useCallback(() => {
    // On a page inside the group, start with the group expanded.
    setGroupOpen(
      entries.some(
        (entry) => isNavGroup(entry) && isGroupActive(entry, pathname),
      ),
    );
    dialogRef.current?.showModal();
    setOpen(true);
  }, [entries, pathname]);

  const close = useCallback(() => {
    dialogRef.current?.close();
    setOpen(false);
  }, []);

  // Keep state in sync when the dialog closes itself (Escape key).
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => setOpen(false);
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, []);

  // Back/forward and language changes must not leave the menu open.
  useEffect(() => {
    dialogRef.current?.close();
  }, [pathname]);

  // While open: lock page scrolling and close when the desktop header takes
  // over, since a hidden modal would keep the page inert.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    const stopWatching = onDesktopChange(close);
    return () => {
      root.style.overflow = previousOverflow;
      stopWatching();
    };
  }, [open, close]);

  useEffect(() => {
    if (!open || !groupOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      setGroupOpen(false);
      groupTriggerRef.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, groupOpen]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={show}
        aria-expanded={open}
        aria-label={openLabel}
        className="flex size-10 items-center justify-center rounded-control border border-line-strong text-ink"
      >
        <Menu aria-hidden="true" className="size-5" />
      </button>

      <dialog
        ref={dialogRef}
        aria-label={navLabel}
        className="m-0 h-dvh max-h-none w-full max-w-none overscroll-contain bg-bg text-ink backdrop:bg-black/60"
      >
        <div className="flex min-h-full flex-col px-5 py-4">
          <div className="flex items-center justify-between">
            <span className="font-display text-lg font-medium">
              Mainsches
            </span>
            <button
              type="button"
              onClick={close}
              aria-label={closeLabel}
              className="flex size-10 items-center justify-center rounded-control border border-line-strong text-ink"
            >
              <X aria-hidden="true" className="size-5" />
            </button>
          </div>

          <nav aria-label={navLabel} className="mt-8 mb-8">
            <ul className="flex flex-col gap-2">
              {entries.map((entry) => {
                if (!isNavGroup(entry)) {
                  return (
                    <li key={entry.href}>
                      <NavItemLink
                        item={entry}
                        onNavigate={close}
                        className={`block ${itemClass}`}
                      />
                    </li>
                  );
                }

                const active = isGroupActive(entry, pathname);
                return (
                  <li key={entry.label}>
                    <button
                      ref={groupTriggerRef}
                      type="button"
                      aria-expanded={groupOpen}
                      aria-controls={groupId}
                      onClick={() => setGroupOpen((current) => !current)}
                      className={`${itemClass} flex items-center justify-between gap-3 text-left transition-colors duration-200 ${
                        active || groupOpen
                          ? "text-ink"
                          : "text-ink-soft hover:text-ink"
                      }`}
                    >
                      <span className={active ? activeNavClass : undefined}>
                        {entry.label}
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        strokeWidth={1.5}
                        className={`size-5 shrink-0 ${groupOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                    <ul
                      id={groupId}
                      hidden={!groupOpen}
                      className="mt-1 mb-2 ml-4 flex flex-col border-l border-line-strong pl-2"
                    >
                      {entry.children.map((item) => (
                        <li key={item.href}>
                          <NavItemLink
                            item={item}
                            onNavigate={close}
                            className="block rounded-control px-3 py-2.5 text-lg font-medium"
                          />
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mt-auto border-t border-line pt-6">
            <LanguageSwitcher
              current={locale}
              label={languageLabel}
              articles={articles}
            />
          </div>
        </div>
      </dialog>
    </div>
  );
}
