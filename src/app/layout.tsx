import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { FluidCursor } from "@/components/effects/FluidCursor";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";
import { JsonLd, schoolJsonLd } from "@/lib/seo";
import { site, siteUrl } from "@/lib/content";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Golden Treasures International School (GTIS) | Private School in Tema, Ghana",
    template: "%s | Golden Treasures International School, Tema",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "Golden Treasures International School",
    "GTIS Tema",
    "private school in Tema",
    "preschool in Tema",
    "primary school in Tema",
    "Junior High School in Tema",
    "international school in Tema, Ghana",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_GH",
    siteName: site.name,
    url: "/",
    title: "Golden Treasures International School (GTIS), Tema",
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  formatDetection: { telephone: true, email: true, address: true },
};

export const viewport: Viewport = {
  themeColor: "#0866a3",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GH" className={`${poppins.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-gold-400 px-5 py-3 font-semibold text-navy-950 transition focus:translate-y-0"
        >
          Skip to main content
        </a>
        <JsonLd data={schoolJsonLd()} />
        <AnnouncementBar />
        <Header />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer />
        <WhatsAppFab />
        <FluidCursor />
      </body>
    </html>
  );
}
