import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * TEMPORARY scaffold used by section stubs during Step 3 (project foundation).
 * Each stub is replaced by the real section in Step 4; delete this file once none use it.
 */
export function PendingSection({
  id,
  name,
  className,
  children,
}: {
  id?: string;
  name: string;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <section id={id} className={cn("band", className)} data-pending={name}>
      <div className="wrap">
        <p className="mute">{name} — pending (Step 4)</p>
        {children}
      </div>
    </section>
  );
}
