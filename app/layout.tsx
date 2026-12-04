import type { Metadata, Viewport } from "next";
import { Caveat } from "next/font/google";
import "./globals.css";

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
    <html lang="en" className={hand.variable}>
      <body>{children}</body>
    </html>
  );
}
