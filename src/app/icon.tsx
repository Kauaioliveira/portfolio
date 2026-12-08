import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

const spaceMono = await readFile(
  join(process.cwd(), "src", "assets", "fonts", "SpaceMono-Regular.ttf"),
);

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#17140f",
          color: "#f1ece1",
          fontFamily: "Space Mono",
          fontSize: 22,
        }}
      >
        K
      </div>
    ),
    { ...size, fonts: [{ name: "Space Mono", data: spaceMono, style: "normal", weight: 400 }] },
  );
}
