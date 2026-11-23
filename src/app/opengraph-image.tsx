import { ImageResponse } from "next/og";

export const alt = "VANTA UMBRA — all-electric hypercar concept";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function loadMichroma(): Promise<ArrayBuffer | null> {
  try {
    const css = await (
      await fetch("https://fonts.googleapis.com/css2?family=Michroma&text=VANTA%20UMBRA")
    ).text();
    const url = css.match(/src: url\((.+?)\) format/)?.[1];
    if (!url) return null;
    return await (await fetch(url)).arrayBuffer();
  } catch {
    return null;
  }
}

export default async function Image() {
  const font = await loadMichroma();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#08090B",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          color: "#EEF1F5",
          fontFamily: font ? "Michroma" : "sans-serif",
        }}
      >
        <div style={{ fontSize: 96, letterSpacing: "0.08em" }}>VANTA UMBRA</div>
        <div style={{ marginTop: 36, width: 360, height: 4, background: "#5CE1FF" }} />
      </div>
    ),
    {
      ...size,
      fonts: font ? [{ name: "Michroma", data: font, style: "normal", weight: 400 }] : undefined,
    },
  );
}
