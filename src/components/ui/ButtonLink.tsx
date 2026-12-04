import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { SmartLink } from "./SmartLink";

export type ButtonVariant = "blue" | "white" | "ghost";

type ButtonLinkProps = Omit<ComponentProps<"a">, "children"> & {
  href: string;
  variant?: ButtonVariant;
  /** Show the trailing ↗ arrow (on by default, as on every prototype button). */
  arrow?: boolean;
  children: ReactNode;
};

/** Sharp OX button rendered as a link: `.btn` + variant from components.css. */
export function ButtonLink({ variant = "blue", arrow = true, className, children, ...rest }: ButtonLinkProps) {
  return (
    <SmartLink className={cn("btn", `btn-${variant}`, className)} {...rest}>
      {children}
      {arrow && (
        <>
          {" "}
          <span className="arr" aria-hidden="true">
            ↗
          </span>
        </>
      )}
    </SmartLink>
  );
}
