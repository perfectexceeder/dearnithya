import type { Metadata, Viewport } from "next";
import { Newsreader, Public_Sans } from "next/font/google";
import "./globals.css";

const serif = Newsreader({
  variable: "--font-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const sans = Public_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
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
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
