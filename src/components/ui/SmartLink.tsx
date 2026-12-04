import Link from "next/link";
import type { ComponentProps } from "react";

type SmartLinkProps = ComponentProps<"a"> & { href: string };

const isInternal = (href: string) => href.startsWith("/") || href.startsWith("#");

/**
 * Internal routes and anchors go through next/link (prefetching, client navigation);
 * tel:, mailto: and external URLs render a plain <a>. External links open in a new tab safely.
 */
export function SmartLink({ href, ...rest }: SmartLinkProps) {
  if (isInternal(href)) return <Link href={href} {...rest} />;

  const external = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : null)}
      {...rest}
    />
  );
}
