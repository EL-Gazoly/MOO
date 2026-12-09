import { ImageResponse } from "next/og";
import { cowFaceDataUri } from "@/lib/cow-svg";

export const alt = "MOO — stress-free social media. No usernames. No follower counts. One big year-end reveal.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const spot = (style: React.CSSProperties) => <div style={{ position: "absolute", background: "#1E1E1E", opacity: 0.07, borderRadius: "50%", ...style }} />;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#FAF7F0", color: "#1E1E1E", fontFamily: "sans-serif" }}>
        {spot({ width: 260, height: 220, left: -60, top: -40 })}
        {spot({ width: 200, height: 170, right: 380, top: 30 })}
        {spot({ width: 300, height: 240, right: -80, bottom: -60 })}
        {spot({ width: 180, height: 150, left: 420, bottom: -50 })}

        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 80px", flex: 1, gap: 22 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div style={{ display: "flex", width: 84, height: 84, borderRadius: 24, background: "#fff", border: "2px solid #E4DED2", alignItems: "center", justifyContent: "center" }}>
              <img src={cowFaceDataUri} width={66} height={66} alt="" />
            </div>
            <div style={{ fontSize: 64, fontWeight: 900, letterSpacing: 2 }}>MOO</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 76, fontWeight: 900, lineHeight: 1.05 }}>
            <span>Social media</span>
            <span>without the stress.</span>
          </div>
          <div style={{ display: "flex", fontSize: 30, color: "#555" }}>No usernames. No follower counts. One big year-end reveal.</div>
          <div style={{ display: "flex", gap: 14, marginTop: 8 }}>
            {["Next.js", "Convex", "Clerk", "shadcn/ui"].map((t) => (
              <div key={t} style={{ display: "flex", padding: "8px 20px", borderRadius: 999, background: "#F9D5DC", fontSize: 24, fontWeight: 700 }}>{t}</div>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", width: 380, alignItems: "center", justifyContent: "center", marginRight: 30 }}>
          <img src={cowFaceDataUri} width={330} height={330} alt="" />
        </div>
      </div>
    ),
    size,
  );
}
