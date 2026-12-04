import type { Metadata, Viewport } from "next";
import { Fraunces, Caveat } from "next/font/google";
import "./globals.css";

// Stand-in for BN Cringe Serif (the main site's heading font).
// To use the real font, upload it to public/fonts/BNCringeSerif.woff2 (or .otf):
// globals.css already looks for it there first.
const serif = Fraunces({
  variable: "--font-serif",
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
});

const hand = Caveat({
  variable: "--font-hand",
  subsets: ["latin"],
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  title: "Dear Nithya · Stay in LA",
  description:
    "Ask Mayor-Elect Nithya Raman to keep her four campaign promises to LA's film and TV workers.",
  openGraph: {
    title: "Dear Nithya · Stay in LA",
    description:
      "Ask Mayor-Elect Nithya Raman to keep her four campaign promises to LA's film and TV workers.",
    images: ["/STAYinLA_LogoBlue.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#2f58b8",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${serif.variable} ${hand.variable}`}>
      <body>{children}</body>
    </html>
  );
}
