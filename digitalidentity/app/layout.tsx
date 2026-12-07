import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? process.env.NEXT_PUBLIC_SITE_URL
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Katasha Siuluta | Socialpreneur",
    template: "%s | SBI Digital Identity",
  },
  description: "A socialpreneur passionate about building sustainable ventures at the intersection of business, technology and social impact.",
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: baseUrl,
    title: "Katasha Siuluta | Socialpreneur",
    description: "Entrepreneurship. Innovation. Social Impact.",
    siteName: "SBI Digital Identity",
    images: [
      {
        url: "/images/katasha-profile.jpg",
        width: 800,
        height: 800,
        alt: "Katasha Siuluta",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Katasha Siuluta | Socialpreneur",
    description: "Entrepreneurship. Innovation. Social Impact.",
    images: ["/images/katasha-profile.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#171717",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} scroll-smooth`}>
      {/*
        CHANGED: Removed bg-offwhite and text-charcoal.
        Now using explicit bg-[#171717] and text-[#F7F6F3] to match the dark theme.
      */}
      <body className="font-sans bg-[#171717] text-[#F7F6F3] min-h-screen flex flex-col overflow-x-hidden antialiased">
        {children}
      </body>
    </html>
  );
}