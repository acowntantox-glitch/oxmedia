import { siteConfig } from "@/config/site";
import { hero } from "@/features/home/data/hero";
import { SmartLink } from "@/components/ui/SmartLink";
import { FooterAgencyLinks } from "./FooterAgencyLinks.client";
import { FooterWordmark } from "./FooterWordmark.client";
import styles from "./SiteFooter.module.css";

/**
 * Site footer (prototype): tagline + contact, Agencies / Explore / Follow columns,
 * rising OX wordmark, legal line. Blue band that continues the Contact section above it
 * on the homepage. Server component; only the agency links and the wordmark are client parts.
 */
export function SiteFooter() {
  const { contact, footer, socials, name } = siteConfig;
  const [line1, line2] = hero.lines;

  return (
    <footer className={`blue ${styles.footer}`}>
      <div className={styles.inner}>
        <div className="wrap">
          <div className={styles.grid}>
            <div>
              <p className={styles.tl}>
                {line1}
                <br />
                {line2}
              </p>
              <p className={styles.ct}>
                <a className={`ln ${styles.phone}`} href={contact.phoneHref}>
                  {contact.phoneDisplay}
                </a>
                <span>{contact.addressFull}</span>
              </p>
            </div>

            <nav aria-label="Our agencies">
              <h4>Agencies</h4>
              <FooterAgencyLinks />
            </nav>

            <nav aria-label="Explore">
              <h4>Explore</h4>
              <ul className={styles.list}>
                {footer.explore.map((item) => (
                  <li key={item.href}>
                    <SmartLink className="ln" href={item.href}>
                      {item.label}
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Follow us">
              <h4>Follow</h4>
              <ul className={styles.list}>
                {socials.map((s) => (
                  <li key={s.label}>
                    {s.href ? (
                      <SmartLink className="ln" href={s.href}>
                        {s.label}
                      </SmartLink>
                    ) : (
                      // No profile URL yet: show the name without a dead "#" link.
                      <span className="ln">{s.label}</span>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <FooterWordmark />

          <div className={styles.legal}>
            <span>
              © {footer.copyrightYear} {name}. {footer.rights}
            </span>
            <span>{contact.country}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
