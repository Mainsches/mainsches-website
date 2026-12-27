"use client";

import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import {
  isGroupActive,
  isNavGroup,
  type NavEntry,
  type NavGroupItem,
} from "@/lib/navigation";
import { NavItemLink, activeNavClass } from "./NavLinks";
import { onDesktopChange } from "./breakpoint";

const itemClass = "rounded-control px-3 py-2 text-sm font-medium";

export function DesktopNav({ entries }: { entries: NavEntry[] }) {
  return (
    <ul className="flex items-center gap-1">
      {entries.map((entry) =>
        isNavGroup(entry) ? (
          <DesktopNavGroup key={entry.label} group={entry} />
        ) : (
          <li key={entry.href}>
            <NavItemLink item={entry} className={`block ${itemClass}`} />
          </li>
        ),
      )}
    </ul>
  );
}

/** Click-operated disclosure with plain links; deliberately no ARIA menu. */
function DesktopNavGroup({ group }: { group: NavGroupItem }) {
  const pathname = usePathname();
  const panelId = useId();
  const rootRef = useRef<HTMLLIElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  // Any navigation, including back/forward, closes the panel.
  const [lastPathname, setLastPathname] = useState(pathname);
  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      triggerRef.current?.focus();
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    const stopWatching = onDesktopChange(() => setOpen(false));
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      stopWatching();
    };
  }, [open]);

  const active = isGroupActive(group, pathname);

  return (
    <li
      ref={rootRef}
      className="relative"
      onBlur={(event) => {
        const next = event.relatedTarget;
        if (next && !event.currentTarget.contains(next)) setOpen(false);
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((current) => !current)}
        className={`${itemClass} flex cursor-pointer items-center gap-1.5 transition-colors duration-200 ${
          active || open ? "text-ink" : "text-ink-soft hover:text-ink"
        }`}
      >
        <span className={active ? activeNavClass : undefined}>
          {group.label}
        </span>
        <ChevronDown
          aria-hidden="true"
          strokeWidth={1.5}
          className={`size-4 ${open ? "rotate-180" : ""}`}
        />
      </button>

      <ul
        id={panelId}
        hidden={!open}
        className="absolute top-full left-0 mt-2 flex w-56 flex-col rounded-card border border-line-strong bg-raised p-1.5 shadow-card"
      >
        {group.children.map((item) => (
          <li key={item.href}>
            <NavItemLink
              item={item}
              onNavigate={() => setOpen(false)}
              className="block rounded-control px-3 py-2.5 text-sm font-medium hover:bg-surface-hover"
            />
          </li>
        ))}
      </ul>
    </li>
  );
}
