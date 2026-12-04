import type { ReactElement } from "react";

/** The prototype's eight generic placeholder shapes (not any real brand's mark). */
const GLYPHS: readonly ReactElement[] = [
  <circle key="0" cx="12" cy="12" r="10" />,
  <path key="1" d="M12 2 22 20H2z" />,
  <rect key="2" x="3" y="3" width="18" height="18" />,
  <path key="3" d="M12 2 22 12 12 22 2 12z" />,
  <path key="4" d="M3 3h8v8H3zM13 13h8v8h-8z" />,
  <path key="5" d="M12 2a10 10 0 1 0 0 20V2z" />,
  <path key="6" d="M2 12h20M12 2v20" stroke="currentColor" strokeWidth="5" />,
  <path key="7" d="M4 20 12 4l8 16h-5l-3-6-3 6z" />,
];

export function PlaceholderGlyph({ index }: { index: number }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {GLYPHS[index % GLYPHS.length]}
    </svg>
  );
}
