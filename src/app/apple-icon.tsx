import { ImageResponse } from "next/og";
import { OX_TILE_PATHS, OX_TILES } from "@/components/brand/ox";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** iOS home-screen icon: the OX mark on brand blue (same artwork as icon.svg). */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#1926B2" }}>
        <svg width="134" height="87" viewBox="0 0 744 482" fill="#fff">
          {OX_TILES.map((t, i) => (
            <path key={i} transform={`translate(${t.x} ${t.y})`} d={OX_TILE_PATHS[t.id]} />
          ))}
        </svg>
      </div>
    ),
    size,
  );
}
