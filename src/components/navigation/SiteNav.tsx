"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { Logo } from "@/components/brand/Logo";
import { useFrame } from "@/components/motion/useFrame";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { siteConfig } from "@/config/site";
import { navHeroBridge } from "./navHeroBridge";
import styles from "./SiteNav.module.css";

/**
 * Fixed site navigation.
 * - `scrolled`: hairline border once the page has moved.
 * - Hero coupling (published by the hero via navHeroBridge): `--hp` fades the glass background,
 *   scales the logo and fades the links; `vidhide` hides the links; `onvid` turns it white over the reel.
 */
export function SiteNav() {
  const navRef = useRef<HTMLElement>(null);
  /** Cached nav height, so hero updates never force a layout read mid-frame. */
  const navHeight = useRef(0);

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

  return (
    <nav ref={navRef} className={styles.nav} aria-label="Main">
      <Link href="/#top" aria-label={`${siteConfig.name} home`}>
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
        <ButtonLink href="/#contact">Let’s talk</ButtonLink>
      </div>
    </nav>
  );
}
