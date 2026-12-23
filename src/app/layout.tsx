import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Inter, JetBrains_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CursorSpotlight from "@/components/ui/CursorSpotlight";

/* ── Fonts ──────────────────────────────────── */
/* Self-hosted to avoid Next.js 16.3 Turbopack next/font/google resolution failures on fresh Vercel builds */
const sourceSerif = localFont({
  src: [
    {
      path: "./fonts/source-serif-4-normal.woff2",
      weight: "400 700",
      style: "normal",
    },
    {
      path: "./fonts/source-serif-4-italic.woff2",
      weight: "400 700",
      style: "italic",
    },
  ],
  variable: "--font-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

/* Giant footer wordmark — formal editorial masthead serif, full caps */
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-masthead",
  display: "swap",
  weight: ["900"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jbmono",
  display: "swap",
  weight: ["400", "500", "600"],
});

const SITE_URL = "https://sayeed-ibne-saif.vercel.app";
const SITE_TITLE = "Sayeed Ibne Saif — Cloud & Infrastructure Engineer";
const SITE_DESCRIPTION =
  "Portfolio, case studies, and IEEE research of Sayeed Ibne Saif — final-year CSE student building from software delivery toward cloud and infrastructure engineering. Linux, networking, Docker, CI/CD, and full-stack systems.";

/* ── Metadata ───────────────────────────────── */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s — Sayeed Ibne Saif",
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Sayeed Ibne Saif",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Sayeed Ibne Saif — Cloud & Infrastructure Engineer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png", sizes: "256x256" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F8F8F5",
};

/* ── Root Layout ────────────────────────────── */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${sourceSerif.variable} ${inter.variable} ${jetbrainsMono.variable} ${playfair.variable}`}
    >
      <body className="bg-paper text-dim font-sans antialiased min-h-screen">
        <CursorSpotlight />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-4 focus:z-[200] focus:px-4 focus:py-2 focus:bg-navy focus:text-white focus:rounded focus:text-sm"
        >
          Skip to content
        </a>
        <Header />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
