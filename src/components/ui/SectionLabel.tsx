import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionLabelProps = {
  /** Left label. Pass a heading element when the label is the section's heading (as in "Why"). */
  start: ReactNode;
  /** Optional right label (hidden under 640px, like the prototype). */
  end?: ReactNode;
  className?: string;
};

/** "LABEL ——————— LABEL" row that opens most sections (prototype: .ag-lab). */
export function SectionLabel({ start, end, className }: SectionLabelProps) {
  return (
    <div className={cn("sec-label", className)}>
      {typeof start === "string" ? <span>{start}</span> : start}
      <i aria-hidden="true" />
      {end != null && <span>{end}</span>}
    </div>
  );
}
