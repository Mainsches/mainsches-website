/** Hides controls that do nothing without JavaScript. */
export function NoScriptStyles() {
  return (
    <noscript>
      <style>{".requires-js{display:none!important}"}</style>
    </noscript>
  );
}
