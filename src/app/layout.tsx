import type { Metadata } from "next";

import { siteConfig } from "@/config/site";
import { fontDisplay, fontSans } from "@/lib/fonts";
import { cn } from "@/lib/utils";

import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} — Nurture All Your Moments Away`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  metadataBase: new URL(siteConfig.url),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={cn(
          "min-h-dvh bg-cream font-sans text-ink antialiased",
          fontSans.variable,
          fontDisplay.variable,
        )}
      >
        {children}
      </body>
    </html>
  );
}
