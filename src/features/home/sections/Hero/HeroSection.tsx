import { HeroArt } from "./HeroArt";
import { HeroHeadline } from "./HeroHeadline";
import { HeroMeta } from "./HeroMeta";
import { HeroStage } from "./HeroStage.client";

/**
 * Hero: a 280vh scroll track with a sticky full-screen stage. A blue "reel" panel grows from
 * its resting frame to full-bleed as you scroll, the headline turns white where the panel
 * covers it, and the nav melts into the panel.
 */
export function HeroSection() {
  return (
    <HeroStage
      headline={<HeroHeadline variant="main" />}
      cloneHeadline={<HeroHeadline variant="clone" />}
      art={<HeroArt />}
      meta={<HeroMeta />}
    />
  );
}
