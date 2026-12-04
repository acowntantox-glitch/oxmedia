import type { CSSVars } from "@/types/css";
import { faqIntro, faqs } from "../../data/faqs";
import { FaqTabs } from "./FaqTabs.client";

/** FAQ: heading row + split-view questions / answer panel. Server component; the tabs are client-side. */
export function FaqSection() {
  return (
    <section id="faq" className="band">
      <div className="wrap">
        <div className="head">
          <h2 className="rv">{faqIntro.title}</h2>
          <p className="mute rv" style={{ "--i": 1 } as CSSVars}>
            {faqIntro.body}
          </p>
        </div>
        <FaqTabs faqs={faqs} cta={faqIntro.cta} />
      </div>
    </section>
  );
}
