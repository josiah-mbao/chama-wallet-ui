import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Providers } from "@/lib/providers";
import ErrorBoundary from "@/components/error-boundary";
import { InstallPrompt } from "@/components/pwa/install-prompt";
import { SkipLink } from "@/components/ui/skip-link";
import { Toaster } from "@/hooks/use-toast";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Chama Wallet - Real-Time Fintech Platform",
  description: "Manage your chama groups with real-time dashboards, live analytics, and secure financial microservice platform",
  keywords: ["chama", "fintech", "savings", "group savings", "kenya", "financial", "microservice"],
  authors: [{ name: "Josiah Mbao" }],
  openGraph: {
    title: "Chama Wallet - Real-Time Fintech Platform",
    description: "Manage your chama groups with real-time dashboards and live analytics",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#0ea5e9" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Chama Wallet" />
        <link rel="apple-touch-icon" href="/icons/icon-192x192.png" />
        <meta name="msapplication-TileColor" content="#0ea5e9" />
        <meta name="msapplication-TileImage" content="/icons/icon-192x192.png" />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        <SkipLink />
        <ErrorBoundary>
          <Providers>
            {children}
            <InstallPrompt />
            <Toaster />
          </Providers>
        </ErrorBoundary>
      </body>
    </html>
  );
}
