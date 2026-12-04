import { HTML_FLAGS, STORAGE_KEYS } from "./constants";

/**
 * Inline script for <head>: runs before first paint, so content that is about to animate in
 * never flashes. Mirrors the prototype's boot logic:
 *  - adds `js` to <html> (enables reveal/entrance styles),
 *  - marks the splash as skipped if it already played this session or motion is reduced.
 */
export const bootScript = `(function(){var d=document.documentElement;d.classList.add(${JSON.stringify(
  HTML_FLAGS.js,
)});var s=false;try{s=sessionStorage.getItem(${JSON.stringify(
  STORAGE_KEYS.splashSeen,
)})==="1";sessionStorage.setItem(${JSON.stringify(STORAGE_KEYS.splashSeen)},"1")}catch(e){}if(s||matchMedia("(prefers-reduced-motion: reduce)").matches)d.classList.add(${JSON.stringify(
  HTML_FLAGS.noSplash,
)})})()`;
