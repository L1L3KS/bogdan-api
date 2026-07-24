import { ImageResponse } from "next/og"

export const runtime = "edge"

export const alt = "Bogdan API - The Most Unreliable API Ever Created"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function TwitterImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "linear-gradient(135deg, #0a0a0f 0%, #1a0a2e 50%, #0a0a2e 100%)",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "80px",
        }}
      >
        <div
          style={{
            fontSize: 72,
            fontWeight: 800,
            background: "linear-gradient(135deg, #a855f7, #3b82f6)",
            backgroundClip: "text",
            color: "transparent",
            marginBottom: 20,
          }}
        >
          Bogdan API
        </div>
        <div style={{ fontSize: 28, color: "#888", textAlign: "center" }}>
          The most unreliable API ever created.
        </div>
      </div>
    ),
    { ...size }
  )
}
