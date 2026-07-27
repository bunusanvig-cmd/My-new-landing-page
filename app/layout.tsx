import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://digitaldk.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Digital DK | Free AI Marketing Consultation",
    template: "%s | Digital DK"
  },
  description:
    "Book a free one-to-one AI marketing consultation and receive a personalized plan to generate more leads and sales.",
  openGraph: {
    title: "Digital DK | Free AI Marketing Consultation",
    description:
      "Get a customized AI marketing plan for your small or medium business.",
    url: "/",
    siteName: "Digital DK",
    type: "website",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Digital DK free AI marketing consultation"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital DK | Free AI Marketing Consultation",
    description:
      "Get a customized AI marketing plan for your small or medium business.",
    images: ["/og-image.svg"]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
