import type { Metadata, Viewport } from "next";
import { Space_Grotesk, JetBrains_Mono, DM_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "https://portfolio-livid-seven-oef94j647n.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Sumeet Dhangare | Trainee Software Engineer · AI/ML Engineer",
    template: "%s | Sumeet Dhangare",
  },
  description:
    "Final-year Computer Science student (B.Tech 2027) specializing in AI/ML Engineering and full-stack development. Building production-grade systems with FastAPI, React, PostgreSQL, and modern ML pipelines.",
  keywords: [
    "Software Engineer",
    "AI/ML Engineer",
    "Trainee Software Engineer",
    "Full Stack Developer",
    "FastAPI",
    "React",
    "PostgreSQL",
    "Machine Learning",
    "Python",
    "TypeScript",
    "Next.js",
  ],
  authors: [{ name: "Sumeet Dhangare" }],
  creator: "Sumeet Dhangare",
  publisher: "Sumeet Dhangare",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Sumeet Dhangare",
    title: "Sumeet Dhangare | Trainee Software Engineer · AI/ML Engineer",
    description:
      "Final-year Computer Science student (B.Tech 2027) specializing in AI/ML Engineering and full-stack development.",
    images: [
      {
        url: "/profile-photo.jpg",
        width: 1024,
        height: 1280,
        alt: "Sumeet Dhangare - Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sumeet Dhangare | Trainee Software Engineer · AI/ML Engineer",
    description:
      "Final-year Computer Science student (B.Tech 2027) specializing in AI/ML Engineering and full-stack development.",
    images: ["/profile-photo.jpg"],
    creator: "@sumeetd04",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0F",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetBrainsMono.variable} ${dmSans.variable} h-full antialiased`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://api.github.com" />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}