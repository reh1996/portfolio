import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Rehan Ali Syed — Full Stack Software Engineer",
  description:
    "Full Stack Software Engineer in Germany. Go, React, TypeScript, PostgreSQL and Kubernetes. 4+ years building enterprise software for Mercedes-Benz and Deutsche Post.",
  keywords: [
    "Full Stack Developer",
    "Software Engineer",
    "Golang",
    "React",
    "TypeScript",
    "Germany",
  ],
  openGraph: {
    title: "Rehan Ali Syed — Full Stack Software Engineer",
    description:
      "Go · React · TypeScript · Kubernetes. 4+ years building enterprise software in Germany.",
    type: "website",
    locale: "en_US",
    alternateLocale: "de_DE",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rehan Ali Syed — Full Stack Software Engineer",
    description: "Go · React · TypeScript · Kubernetes. Enterprise software engineer in Germany.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
