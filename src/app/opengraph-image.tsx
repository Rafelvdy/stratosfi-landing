import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = "Stratosfi: custom websites, built properly and kept online";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social card in the brand's hero look: Stratos blue sky over the curve of the earth. */
export default async function OpengraphImage() {
  // Static instance of Anybody (OFL) at 125% width, weight 800: the brand's display face.
  const anybody = await readFile(join(process.cwd(), "src/app/_fonts/anybody-expanded-800.woff"));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          fontFamily: "Anybody",
          background: "#2447E8",
          color: "#FFFFFF",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 36, fontWeight: 700 }}>
          <svg width="52" height="52" viewBox="0 0 32 32">
            <path d="M2 25 Q16 11 30 25" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
            <circle cx="16" cy="8" r="3.4" fill="#8EF5B4" />
          </svg>
          stratosfi
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20, marginBottom: 170 }}>
          <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1, letterSpacing: -1.5, maxWidth: 1000 }}>
            {`${site.shortTitle}.`}
          </div>
          <div style={{ fontSize: 26, color: "#D6DDFC" }}>Websites from £300 · Hosting from £30 a month</div>
        </div>
        {/* The curve of the earth, drawn with boxes because the image renderer has no SVG arcs. */}
        <div
          style={{
            position: "absolute",
            left: -500,
            top: 470,
            width: 2200,
            height: 900,
            borderRadius: "50%",
            background: "#0A1450",
            border: "3px solid #FFFFFF",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: -440,
            top: 492,
            width: 2080,
            height: 860,
            borderRadius: "50%",
            border: "2px solid #8EF5B4",
            display: "flex",
          }}
        />
      </div>
    ),
    { ...size, fonts: [{ name: "Anybody", data: anybody, weight: 800, style: "normal" }] },
  );
}
