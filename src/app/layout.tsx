import type { Metadata, Viewport } from "next";
import { SmoothScroll } from "@/components/SmoothScroll";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FAFAFA",
};

export const metadata: Metadata = {
  title: "Aarohan — Help every individual achieve their highest physical potential",
  description:
    "Aarohan connects what a coach intended, what an athlete did, how their body responded, and what should change next—uniting club timing, computer vision, surface EMG wearables, and coach-approved AI.",
  openGraph: {
    title: "Aarohan — AI for Health & Coaching Intelligence",
    description:
      "Connecting what a coach intended, what an athlete did, and how their body responded—starting with HYROX clubs.",
    type: "website",
    siteName: "Aarohan",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Aarohan — Help every individual achieve their highest physical potential",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aarohan — Help every individual achieve their highest physical potential",
    description:
      "Connecting what a coach intended, what an athlete did, and how their body responded—starting with HYROX clubs.",
    images: ["/images/og-image.png"],
  },
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;700&family=Geist+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <link
          rel="preload"
          as="image"
          href="/images/helm-dashboard.webp"
          type="image/webp"
          fetchPriority="high"
        />
      </head>
      <body className="bg-[#FAFAFA] text-[#0E0B0A] antialiased selection:bg-[#0E0B0A] selection:text-white">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
