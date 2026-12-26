/** Tailwind's `lg`, where the header switches between mobile and desktop. */
const DESKTOP_QUERY = "(min-width: 64rem)";

/** Runs the callback when the header layout changes; returns the cleanup. */
export function onDesktopChange(callback: () => void): () => void {
  const query = window.matchMedia(DESKTOP_QUERY);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}
