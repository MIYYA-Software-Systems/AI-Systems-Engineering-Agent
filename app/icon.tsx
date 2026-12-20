import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          background: "#080B12",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: 16,
            height: 16,
            border: "2px solid #00C8FF",
            borderRadius: 5,
            boxShadow: "0 0 8px #2563EB",
          }}
        />
      </div>
    ),
    { ...size },
  );
}
