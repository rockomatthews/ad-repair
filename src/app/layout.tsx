import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AdPair AI | Creator Ad Campaign Desk",
  description:
    "Generate paid creator ad campaign packs for DTC and Shopify brands: hooks, scripts, shots, outreach, compliance, and test order.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
