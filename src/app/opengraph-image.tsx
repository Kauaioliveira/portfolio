import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

import { profile } from "@/content/portfolio";

export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const fontsDir = join(process.cwd(), "src", "assets", "fonts");

// Lido uma vez no escopo do módulo: não depende de dados da requisição.
const [newsreaderMedium, newsreaderItalic, spaceMono] = await Promise.all([
  readFile(join(fontsDir, "Newsreader-Medium.ttf")),
  readFile(join(fontsDir, "Newsreader-MediumItalic.ttf")),
  readFile(join(fontsDir, "SpaceMono-Regular.ttf")),
]);

const CREAM = "#f1ece1";
const INK = "#17140f";
const TERRACOTTA = "#a8461f";
const BODY = "#3b362e";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          backgroundColor: CREAM,
          color: INK,
          fontFamily: "Newsreader",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "36px 64px",
            borderBottom: `2px solid ${INK}`,
            fontFamily: "Space Mono",
            fontSize: 22,
            letterSpacing: 3,
            textTransform: "uppercase",
          }}
        >
          <span>{profile.masthead}</span>
          <span style={{ color: TERRACOTTA }}>{profile.location}</span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flex: 1,
            justifyContent: "center",
            padding: "0 64px",
            fontSize: 86,
            lineHeight: 1.02,
          }}
        >
          <span>Software que sai do</span>
          <div style={{ display: "flex" }}>
            <span style={{ fontStyle: "italic", color: TERRACOTTA }}>requisito</span>
            <span>&nbsp;à produção.</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 10,
            padding: "0 64px 52px",
            fontFamily: "Space Mono",
          }}
        >
          <span style={{ fontSize: 30 }}>{profile.name}</span>
          <span style={{ fontSize: 24, color: BODY }}>
            {profile.role} · React · Next.js · TypeScript
          </span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Newsreader", data: newsreaderMedium, style: "normal", weight: 500 },
        { name: "Newsreader", data: newsreaderItalic, style: "italic", weight: 500 },
        { name: "Space Mono", data: spaceMono, style: "normal", weight: 400 },
      ],
    },
  );
}
