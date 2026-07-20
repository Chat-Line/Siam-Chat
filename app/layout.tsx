import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SiamChat — AI Support Workspace",
  description: "พื้นที่ทำงานบริการลูกค้าด้วย AI ที่รวดเร็ว เป็นธรรมชาติ และควบคุมได้",
  icons: {
    icon: "/og.png",
    shortcut: "/og.png",
  },
  openGraph: {
    title: "SiamChat — AI Support Workspace",
    description: "ตอบลูกค้าเร็วขึ้น ด้วย AI ที่เข้าใจธุรกิจไทย",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "SiamChat" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SiamChat — AI Support Workspace",
    description: "ตอบลูกค้าเร็วขึ้น ด้วย AI ที่เข้าใจธุรกิจไทย",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="th">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>{children}</body>
    </html>
  );
}
