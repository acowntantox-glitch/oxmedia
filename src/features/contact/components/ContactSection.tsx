import { siteConfig } from "@/config/site";
import type { CSSVars } from "@/types/css";
import { contactCopy } from "../data";
import { ContactAction } from "./ContactAction";
import { ContactForm } from "./ContactForm.client";
import { DubaiClock } from "./DubaiClock.client";
import { WhatsAppAction } from "./WhatsAppAction.client";
import styles from "./Contact.module.css";

const stagger = (i: number) => ({ "--i": i }) as CSSVars;

/**
 * Contact hub (blue band): heading, quick actions (call / WhatsApp / visit), live Dubai clock,
 * and the quick-note form. Server component; the clock, WhatsApp link and form are client parts.
 * The footer that follows continues this blue band (see SiteFooter).
 */
export function ContactSection() {
  const { contact } = siteConfig;

  return (
    <section id="contact" className={`band blue ${styles.contact}`}>
      <div className={`wrap ${styles.ct}`}>
        <div>
          <h2 className="rv">{contactCopy.title}</h2>
          {/* Opacity inline, as in the prototype: it out-ranks the reveal, so this line only slides in. */}
          <p className={`${styles.intro} rv`} style={{ ...stagger(1), opacity: 0.85 }}>
            {contactCopy.intro}
          </p>
          <div className={`${styles.acts} rv`} style={stagger(2)}>
            <ContactAction
              href={contact.phoneHref}
              icon="phone"
              label={contactCopy.actions.call.label}
              value={contact.phoneDisplay}
            />
            <WhatsAppAction />
            <ContactAction
              href={contact.mapUrl}
              icon="pin"
              label={contactCopy.actions.visit.label}
              value={contact.addressShort}
              external
            />
          </div>
          <DubaiClock />
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
