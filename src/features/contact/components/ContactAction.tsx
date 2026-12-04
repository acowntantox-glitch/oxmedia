import type { ReactNode } from "react";
import styles from "./Contact.module.css";

export type ContactIcon = "phone" | "whatsapp" | "pin";

const ICONS: Record<ContactIcon, ReactNode> = {
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />,
  whatsapp: (
    <>
      <path d="M3 21l1.6-4.6A8.5 8.5 0 1 1 8 19.5z" />
      <path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1.2-1.2 2 1-1 1.7c-3.6.2-7.9-4-7.7-7.7l1.7-1 1 2z" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
};

type ContactActionProps = {
  href: string;
  icon: ContactIcon;
  label: string;
  value: string;
  /** Opens in a new tab (WhatsApp, Maps). */
  external?: boolean;
  onClick?: () => void;
};

/** One quick-action card: icon, small label, bold value, ↗ — slides and turns white on hover. */
export function ContactAction({ href, icon, label, value, external, onClick }: ContactActionProps) {
  return (
    <a
      className={styles.act}
      href={href}
      onClick={onClick}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : null)}
    >
      <span className={styles.ic}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          {ICONS[icon]}
        </svg>
      </span>
      <span>
        <small>{label}</small>
        <b>{value}</b>
      </span>
      <span className="arr" aria-hidden="true">
        ↗
      </span>
    </a>
  );
}
