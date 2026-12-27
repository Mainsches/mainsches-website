"use client";

import { useState, useSyncExternalStore } from "react";
import { Link2, Share2 } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/types";

const actionClass =
  "inline-flex min-h-11 cursor-pointer items-center gap-2 text-sm text-ink-soft transition-colors duration-200 hover:text-gold-soft";

const noSubscription = () => () => {};

/** Shares the canonical address, never the current (preview or local) one. */
export function ShareActions({
  url,
  title,
  dict,
}: {
  url: string;
  title: string;
  dict: Dictionary["knowledge"]["article"];
}) {
  const [status, setStatus] = useState("");
  const canShare = useSyncExternalStore(
    noSubscription,
    () => typeof navigator.share === "function",
    () => false,
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setStatus(dict.copied);
    } catch {
      setStatus(dict.copyFailed);
    }
  };

  // Rejects when the visitor closes the share sheet, which is not an error.
  const share = () => navigator.share({ title, url }).catch(() => {});

  return (
    <div className="flex flex-wrap items-center gap-x-6">
      <button type="button" onClick={copy} className={`requires-js ${actionClass}`}>
        <Link2 aria-hidden="true" className="size-4" />
        {dict.copyLink}
      </button>
      {canShare ? (
        <button type="button" onClick={share} className={actionClass}>
          <Share2 aria-hidden="true" className="size-4" />
          {dict.shareNative}
        </button>
      ) : null}
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
        target="_blank"
        rel="noopener noreferrer"
        className={actionClass}
      >
        {dict.shareLinkedIn}
      </a>
      <span role="status" className="text-sm text-gold-soft">
        {status}
      </span>
    </div>
  );
}
