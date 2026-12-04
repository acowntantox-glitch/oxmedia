import { bootScript } from "@/lib/boot";

/** Render inside <head> of the root layout. See `bootScript` for what it does. */
export function BootScript() {
  return <script dangerouslySetInnerHTML={{ __html: bootScript }} />;
}
