import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Rahil Samant | Aerospace Engineering Portfolio",
    template: "%s | Rahil Samant",
  },
  description: "Mechanical Engineering student at PCCOE, Pune aspiring to become an Aeronautical/Aerospace Engineer. Showcasing UAV projects, CAD designs, certifications, and aviation interests.",
  keywords: [
    "aerospace engineering",
    "mechanical engineering",
    "UAV",
    "drone",
    "CAD",
    "AutoCAD",
    "propulsion systems",
    "aerodynamics",
    "PCCOE",
    "Rahil Samant",
  ],
  authors: [{ name: "Rahil Samant" }],
  creator: "Rahil Samant",
  publisher: "Rahil Samant",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://rahil-samant.vercel.app",
    siteName: "Rahil Samant | Aerospace Engineering Portfolio",
    title: "Rahil Samant | Aerospace Engineering Portfolio",
    description: "Mechanical Engineering student at PCCOE, Pune aspiring to become an Aeronautical/Aerospace Engineer.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Rahil Samant - Aerospace Engineering Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rahil Samant | Aerospace Engineering Portfolio",
    description: "Mechanical Engineering student at PCCOE, Pune aspiring to become an Aeronautical/Aerospace Engineer.",
    images: ["/og-image.png"],
  },
  verification: {
    google: "google-site-verification-code",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#020617" },
    { media: "(prefers-color-scheme: dark)", color: "#020617" },
  ],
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
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://vercel.com" />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}