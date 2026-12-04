"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { useFrame } from "@/components/motion/useFrame";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { siteConfig } from "@/config/site";
import { BREAKPOINTS } from "@/lib/constants";
import { cn } from "@/lib/cn";
import type { CSSVars } from "@/types/css";
import { navHeroBridge } from "./navHeroBridge";
import styles from "./SiteNav.module.css";

const MENU_ID = "site-menu";

/**
 * Fixed site navigation.
 * - `scrolled`: hairline border once the page has moved.
 * - Hero coupling (published by the hero via navHeroBridge): `--hp` fades the glass background,
 *   scales the logo and fades the links; `vidhide` hides the links; `onvid` turns it white over the reel.
 * - Up to BREAKPOINTS.nav the links are hidden (prototype) and a menu button replaces the
 *   "Let’s talk" button: it opens a full-screen blue menu with the links and the call to action.
 */
export function SiteNav() {
  const navRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  /** Cached nav height, so hero updates never force a layout read mid-frame. */
  const navHeight = useRef(0);
  const [open, setOpen] = useState(false);

  useFrame(() => {
    const scrolled = scrollY > 8; // read
    return () => navRef.current?.classList.toggle(styles.scrolled!, scrolled); // write
  });

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    navHeight.current = nav.offsetHeight;
    const ro = new ResizeObserver(() => (navHeight.current = nav.offsetHeight));
    ro.observe(nav);

    // Prototype rules: the nav melts while the hero is under it, using the panel's eased growth.
    const unsubscribe = navHeroBridge.subscribe(({ progress, heroBottom, panelTop }) => {
      const h = navHeight.current;
      const inHero = heroBottom > h;
      const hp = inHero ? progress : 0;
      nav.style.setProperty("--hp", hp.toFixed(3));
      nav.classList.toggle(styles.vidhide!, hp > 0.62);
      nav.classList.toggle(styles.onvid!, inHero && panelTop < h * 0.6);
    });

    return () => {
      unsubscribe();
      ro.disconnect();
    };
  }, []);

  // While the menu is open: lock page scroll, keep focus inside (button + menu), Esc closes,
  // and close it if the window grows past the breakpoint (the menu doesn't exist there).
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const button = buttonRef.current;
    root.style.overflow = "hidden";
    menuRef.current?.querySelector<HTMLElement>("a")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button?.focus();
        return;
      }
      if (e.key !== "Tab" || !button || !menuRef.current) return;
      // Move focus ourselves, cycling through the close button and the menu links. Safari skips
      // links on Tab by default, so relying on the browser's order would let focus escape.
      const items = [button, ...menuRef.current.querySelectorAll<HTMLElement>("a")];
      const at = items.indexOf(document.activeElement as HTMLElement);
      const next = at === -1 ? 0 : (at + (e.shiftKey ? -1 : 1) + items.length) % items.length;
      e.preventDefault();
      items[next]!.focus();
    };
    const wide = matchMedia(`(min-width: ${BREAKPOINTS.nav + 1}px)`);
    const onWide = () => wide.matches && setOpen(false);

    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      root.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <nav ref={navRef} className={cn(styles.nav, open && styles.menuOpen)} aria-label="Main">
        <Link href="/#top" aria-label={`${siteConfig.name} home`} onClick={close}>
          <Logo />
        </Link>
        <ul className={styles.links}>
          {siteConfig.nav.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>{item.label}</Link>
            </li>
          ))}
        </ul>
        <div className={styles.nr}>
          <ButtonLink href={siteConfig.navCta.href} className={styles.talk}>
            {siteConfig.navCta.label}
          </ButtonLink>
          <button
            ref={buttonRef}
            type="button"
            className={styles.menuBtn}
            aria-expanded={open}
            aria-controls={MENU_ID}
            aria-label={open ? siteConfig.menu.close : siteConfig.menu.open}
            onClick={() => setOpen((o) => !o)}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>
      </nav>

      {/* Outside <nav>: its backdrop-filter would make it the containing block of a fixed child. */}
      <div
        ref={menuRef}
        id={MENU_ID}
        className={styles.menu}
        data-open={open || undefined}
        inert={!open}
        role="dialog"
        aria-modal="true"
        aria-label={siteConfig.menu.label}
      >
        <ul className={styles.menuLinks}>
          {siteConfig.nav.map((item, i) => (
            <li key={item.href} style={{ "--i": i } as CSSVars}>
              <Link href={item.href} onClick={close}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className={styles.menuFoot} style={{ "--i": siteConfig.nav.length } as CSSVars}>
          <ButtonLink href={siteConfig.navCta.href} variant="white" onClick={close}>
            {siteConfig.navCta.label}
          </ButtonLink>
          <a className="ln" href={siteConfig.contact.phoneHref}>
            {siteConfig.contact.phoneDisplay}
          </a>
        </div>
      </div>
    </>
  );
}
