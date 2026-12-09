import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { GeistMono } from "geist/font/mono";
import "@/styles/globals.css";
import { site } from "@/content/site";
import { profile } from "@/content/profile";
import { bootScript } from "@/lib/animation/boot-script";
import { SiteHeader } from "@/components/navigation/site-header";
import { ScrollOrchestrator } from "@/components/motion/scroll-orchestrator";
import { Tilt } from "@/components/motion/tilt";
import { Choreographer } from "@/components/motion/choreographer";

const fredoka = localFont({
  src: "./fonts/Fredoka-Variable.woff2",
  variable: "--font-fredoka",
  weight: "300 700",
  display: "swap",
});

const nunito = localFont({
  src: "./fonts/Nunito-Variable.woff2",
  variable: "--font-nunito",
  weight: "200 1000",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s — ${profile.name}` },
  description: site.description,
  applicationName: site.shortTitle,
  authors: [{ name: profile.name, url: "https://github.com/HoeunPichet" }],
  creator: profile.name,
  keywords: [
    "Hoeun Pichet",
    "Software Engineer",
    "Phnom Penh",
    "Cambodia",
    "Next.js",
    "TypeScript",
    "Java",
    "Spring Boot",
    "Full-stack",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: "/",
    siteName: site.shortTitle,
    title: site.title,
    description: site.description,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "PICHET — Beyond the Code. Hoeun Pichet, Software Engineer.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }], apple: "/apple-icon.png" },
  formatDetection: { email: false, telephone: false, address: false },
};

export const viewport: Viewport = {
  themeColor: site.themeColor.dark,
  colorScheme: "dark light",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      data-style="3d"
      data-motion="reduced"
      suppressHydrationWarning
      className={`${fredoka.variable} ${nunito.variable} ${GeistMono.variable}`}
    >
      <head>
        {/* Constant inline script (no user input): sets theme/motion before first paint. */}
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body className="bg-bg text-fg">
        <a
          href="#main"
          className="bg-fg text-bg fixed top-3 left-3 z-[80] -translate-y-24 rounded-full px-4 py-2 focus:translate-y-0"
        >
          Skip to content
        </a>
        <SiteHeader />
        <ScrollOrchestrator />
        <Tilt />
        <Choreographer />
        {children}
        <div className="grain" aria-hidden />
      </body>
    </html>
  );
}
