import { NextResponse } from "next/server";
import QRCode from "qrcode";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const format = searchParams.get("format") === "svg" ? "svg" : "png";

  // Use the permanent URL, not a temporary Vercel preview
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sbidigitalidentity.com";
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
      return new NextResponse(buffer, {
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