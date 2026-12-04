import { ImageResponse } from "next/og";
import { OX_TILE_PATHS, OX_TILES } from "@/components/brand/ox";
import { siteConfig } from "@/config/site";

export const alt = siteConfig.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social share card: the OX mark and tagline on brand blue. */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "radial-gradient(circle at 70% 20%, #3D4BEA, #1926B2 55%, #0E1680)",
          color: "#fff",
        }}
      >
        <svg width="248" height="161" viewBox="0 0 744 482" fill="#fff">
          {OX_TILES.map((t, i) => (
            <path key={i} transform={`translate(${t.x} ${t.y})`} d={OX_TILE_PATHS[t.id]} />
          ))}
        </svg>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: "-0.05em", lineHeight: 0.95 }}>
            {siteConfig.tagline}
          </div>
          <div style={{ fontSize: 28, opacity: 0.8 }}>Full-service marketing agency · Dubai, UAE</div>
        </div>
      </div>
    ),
    size,
  );
}
