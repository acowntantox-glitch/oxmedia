import type { Metadata } from "next";
import ReactDOM from "react-dom";
import { OxSprite } from "@/components/brand/OxSprite";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Splash } from "@/components/layout/Splash";
import { BootScript } from "@/components/layout/BootScript";
import { SiteNav } from "@/components/navigation/SiteNav";
import { defaultMetadata } from "@/config/seo";
import { inter, sora } from "./fonts";
import "./globals.css";

export const metadata: Metadata = defaultMetadata();

export default function RootLayout({ children }: LayoutProps<"/">) {
  // The logo is a CSS mask; fetch it early so the nav mark paints with the page.
  // Mask images are requested in CORS mode, so the preload must match (crossOrigin).
  ReactDOM.preload("/brand/logo-white.png", { as: "image", crossOrigin: "anonymous" });

  return (
    // suppressHydrationWarning: BootScript adds classes to <html> before hydration.
    <html lang="en" className={`${sora.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        <BootScript />
      </head>
      <body>
        <OxSprite />
        <Splash />
        <SiteNav />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
