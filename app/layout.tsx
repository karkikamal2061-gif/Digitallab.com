import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
});

const siteUrl = "https://example.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Client Acquisition System for Service Businesses | Website Design & Meta Ads Expert",
  description:
    "Build a simple client acquisition system that helps service businesses get predictable, qualified inquiries through a conversion-focused website and Meta ads.",
  openGraph: {
    title: "Client Acquisition System for Service Businesses",
    description:
      "Conversion-focused website design and Meta ads for service businesses that want more qualified inquiries without guessing what to fix next.",
    url: siteUrl,
    siteName: "Client Acquisition Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Client Acquisition System for Service Businesses",
    description:
      "Get a conversion-focused website and Meta ads system designed to bring qualified inquiries consistently.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} ${fraunces.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
