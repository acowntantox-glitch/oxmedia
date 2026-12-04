/**
 * A script that runs during HTML parsing on the server-rendered page (before first paint), e.g. to
 * fill in a value that depends on the visitor's clock. On client renders React would warn about a
 * <script>, so it renders as inert `text/plain` there; suppressHydrationWarning covers the switch.
 * Pattern from the Next.js "Preventing flash before hydration" guide.
 */
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
