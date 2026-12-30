import { ImageResponse } from "next/og";
import { LogoSymbol } from "@/components/logo";
import { site } from "@/lib/site";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        background: "#0a0a0a",
        color: "#fafafa",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 24, fontSize: 48 }}>
        <LogoSymbol width={96} height={96} />
        {site.name}
      </div>
      <div style={{ display: "flex", fontSize: 76, lineHeight: 1.1 }}>
        Seu cliente já está procurando. Faça ele chegar até você.
      </div>
    </div>,
    size,
  );
}
