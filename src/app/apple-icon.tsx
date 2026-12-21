import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#2447E8" }}>
        <svg width="180" height="180" viewBox="0 0 32 32">
          <path d="M5 23.5 Q16 12.5 27 23.5" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="16" cy="9" r="3.2" fill="#8EF5B4" />
        </svg>
      </div>
    ),
    size,
  );
}
