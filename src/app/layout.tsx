import type { Metadata } from "next";
import { PT_Sans, Source_Code_Pro } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { LanguageProvider } from "@/lib/language-context";
import { TranslationStatus } from "@/components/shared/TranslationStatus";
import { PWAInstallPrompt } from "@/components/shared/PWAInstallPrompt";
import { OfflineIndicator } from "@/components/shared/OfflineIndicator";
import { cn } from "@/lib/utils";
import "leaflet/dist/leaflet.css";

const ptSans = PT_Sans({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-pt-sans",
});

const sourceCodePro = Source_Code_Pro({
  subsets: ["latin"],
  variable: "--font-source-code-pro",
});

export const metadata: Metadata = {
  title: "Suraksha - Disaster Management",
  description: "A comprehensive disaster management application for emergency response and safety with offline support and multi-language translation.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Suraksha",
  },
  icons: {
    icon: "/icons/icon.svg",
    apple: [
      { url: "/icons/suraksha.png", sizes: "152x152", type: "image/png" },
      { url: "/icons/suraksha.png", sizes: "192x192", type: "image/png" },
    ],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#dc2626",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:wght@400;700&family=Source+Code+Pro&display=swap" rel="stylesheet" />
        
        {/* PWA Meta Tags */}
        <meta name="application-name" content="Suraksha" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Suraksha" />
        <meta name="format-detection" content="telephone=no" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="msapplication-config" content="/browserconfig.xml" />
        <meta name="msapplication-TileColor" content="#dc2626" />
        <meta name="msapplication-tap-highlight" content="no" />
        
        {/* Favicon and Icons */}
        <link rel="icon" type="image/svg+xml" href="/icons/icon.svg" />
        <link rel="apple-touch-icon" href="/icons/icon-152x152.png" />
        <link rel="apple-touch-icon" sizes="152x152" href="/icons/icon-152x152.png" />
        <link rel="apple-touch-icon" sizes="192x192" href="/icons/icon-192x192.png" />
        
        {/* Splash Screens for iOS */}
        <link rel="apple-touch-startup-image" href="/splash_screens/iPhone_13_mini__iPhone_12_mini__iPhone_11_Pro__iPhone_XS__iPhone_X_portrait.png" media="device-width: 375px and device-height: 812px and -webkit-device-pixel-ratio: 3 and orientation: portrait" />
        <link rel="apple-touch-startup-image" href="/splash_screens/iPhone_13_Pro_Max__iPhone_13_Pro_Max_portrait.png" media="device-width: 428px and device-height: 926px and -webkit-device-pixel-ratio: 3 and orientation: portrait" />
      </head>
      <body
        className={cn(
          "min-h-screen bg-background font-body antialiased",
          ptSans.variable,
          sourceCodePro.variable
        )}
      >
        <LanguageProvider>
          {children}
          <TranslationStatus />
          <OfflineIndicator />
          <PWAInstallPrompt />
          <Toaster />
        </LanguageProvider>
      </body>
    </html>
  );
}
