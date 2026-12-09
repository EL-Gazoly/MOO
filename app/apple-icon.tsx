import { ImageResponse } from "next/og";
import { cowFaceDataUri } from "@/lib/cow-svg";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#F9D5DC" }}>
        <img src={cowFaceDataUri} width={140} height={140} alt="" />
      </div>
    ),
    size,
  );
}
