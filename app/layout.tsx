import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-display", display: "swap" });
const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });

const title = "Laith Khlaf | Informatics Engineer & Full-Stack Developer";
const description =
  "Laith Khlaf is an Informatics Engineer and full-stack developer in Damascus, Syria. View selected software projects and IT experience.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://laith-khlaf.vercel.app"),
  title, description,
  openGraph: {
    title, description, type: "website", siteName: "Laith Khlaf",
    images: [{ url: "/og.jpg", width: 1200, height: 675, alt: "Laith Khlaf – Informatics Engineer and Full-Stack Developer" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
};
export const viewport: Viewport = { themeColor: "#080A12" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
