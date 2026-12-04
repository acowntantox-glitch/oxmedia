import { cn } from "@/lib/cn";
import styles from "./SectionIntro.module.css";

type SectionIntroProps = {
  /** Two display lines, rendered with a line break between them. */
  title: readonly [string, string];
  body: string;
  className?: string;
};

/**
 * Large two-line heading with a supporting paragraph beside it (stacks under 1000px).
 * Prototype: .ag-head — used by the Agencies and Clients sections. Reveals on scroll.
 */
export function SectionIntro({ title, body, className }: SectionIntroProps) {
  return (
    <div className={cn(styles.head, "rv", className)}>
      <h2>
        {title[0]}
        <br />
        {title[1]}
      </h2>
      <p>{body}</p>
    </div>
  );
}
