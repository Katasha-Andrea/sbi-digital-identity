import { NextResponse } from "next/server";
import QRCode from "qrcode";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const format = searchParams.get("format") === "svg" ? "svg" : "png";

  // Use the live production URL
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sbi-digital-identity.vercel.app";
  const profileUrl = `${baseUrl}/katasha`;

  try {
    if (format === "svg") {
      const svg = await QRCode.toString(profileUrl, {
        type: "svg",
        errorCorrectionLevel: "H",
        margin: 4,
        color: { dark: "#171717", light: "#FFFFFF" },
      });
      return new NextResponse(svg, {
        headers: { "Content-Type": "image/svg+xml" },
      });
    } else {
      const buffer = await QRCode.toBuffer(profileUrl, {
        type: "png",
        errorCorrectionLevel: "H",
        margin: 4,
        color: { dark: "#171717", light: "#FFFFFF" },
        width: 1024,
      });

      // FIX: Convert Buffer to Uint8Array to satisfy Vercel's strict BodyInit type
      return new NextResponse(new Uint8Array(buffer), {
        headers: {
          "Content-Type": "image/png",
          "Content-Disposition": 'attachment; filename="katasha-qr.png"',
        },
      });
    }
  } catch (error) {
    return new NextResponse("Error generating QR code", { status: 500 });
  }
}