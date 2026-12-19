import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aarohan — Help every individual achieve their highest physical potential",
  description:
    "Aarohan connects what a coach intended, what an athlete did, how their body responded, and what should change next—uniting club timing, computer vision, surface EMG wearables, and coach-approved AI.",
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
          href="https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700&family=Geist+Mono:wght@400;500;600&family=Inter:wght@400;500;600;700&family=Mona+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#FAFAFA] text-[#0E0B0A] antialiased selection:bg-[#FF5F1F] selection:text-white">
        {children}
      </body>
    </html>
  );
}
