import type { Metadata, Viewport } from "next";
import {
  Figtree,
  Instrument_Serif,
  Noto_Sans_Devanagari,
} from "next/font/google";
import "./globals.css";
import { ScrollProgress } from "@/components/scroll-progress";
import { AnimGate } from "@/components/anim-gate";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MobileActionBar } from "@/components/mobile-action-bar";
import { DesktopQuickActions } from "@/components/desktop-quick-actions";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Analytics } from "@/components/analytics";
import { SpeedInsights } from "@vercel/speed-insights/next";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  weight: "400",
  style: "italic",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

const notoSansDevanagari = Noto_Sans_Devanagari({
  variable: "--font-devanagari",
  subsets: ["devanagari"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: "The Mental Health · Dr. Mithila Desai, Clinical Psychologist",
    template: "%s · The Mental Health",
  },
  description:
    "Talking therapy and psychological assessment with Dr. Mithila Desai in Borivali West and Andheri West, Mumbai, and online.",
  robots:
    process.env.SITE_INDEXABLE === "true"
      ? { index: true, follow: true }
      : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#723E22" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${figtree.variable} ${instrumentSerif.variable} ${notoSansDevanagari.variable} h-full antialiased`}
    >
      <body>
        <div className="site">
          <ScrollProgress />
          <AnimGate />
          <SiteHeader />
          <Breadcrumbs />
          {children}
          <SiteFooter />
          <MobileActionBar />
          <DesktopQuickActions />
          <Analytics />
          <SpeedInsights />
        </div>
      </body>
    </html>
  );
}
