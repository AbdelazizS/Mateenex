import { ImageResponse } from "next/og";
import { join } from "node:path";
import { readFile } from "node:fs/promises";

export const alt = "Mateenex — Software Engineering Company";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const logoData = await readFile(join(process.cwd(), "public/brand/logo-mark.png"), "base64");
const logoSrc = `data:image/png;base64,${logoData}`;

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(160deg, #0f2a47 0%, #0b2136 55%, #0a1c2e 100%)",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -140,
            left: -80,
            width: 520,
            height: 520,
            borderRadius: "50%",
            background: "rgba(15,163,163,0.25)",
            filter: "blur(10px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -160,
            right: -100,
            width: 560,
            height: 560,
            borderRadius: "50%",
            background: "rgba(217,164,65,0.16)",
            filter: "blur(10px)",
          }}
        />
        <img src={logoSrc} width={132} height={132} alt="" style={{ position: "relative" }} />
        <div
          style={{
            marginTop: 32,
            fontSize: 72,
            fontWeight: 700,
            color: "#ffffff",
            letterSpacing: "-0.02em",
            position: "relative",
          }}
        >
          Mateenex
        </div>
        <div
          style={{
            marginTop: 18,
            fontSize: 28,
            color: "rgba(255,255,255,0.6)",
            position: "relative",
          }}
        >
          Software Engineering Company · Dubai, UAE
        </div>
      </div>
    ),
    { ...size }
  );
}
