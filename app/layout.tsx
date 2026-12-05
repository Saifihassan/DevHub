import type { Metadata } from "next";
import { DM_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { ThemeProvider } from "@/context/ThemeContext";
import IntroLoader from "@/components/IntroLoader";
import DevHubAssistantWidget from "@/components/DevHubAssistantWidget";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://devhub.agency"),
  title: "Dev Hub | Websites, Online Stores & Business Software",
  description:
    "Dev Hub builds straightforward, fast websites, online stores, QR booking systems, and custom AI assistants in 48 hours.",
  icons: {
    icon: [
      { url: "/icon-192.png?v=devhub3", sizes: "192x192", type: "image/png" },
      { url: "/favicon.svg?v=devhub3", type: "image/svg+xml" },
      { url: "/favicon.ico?v=devhub3", sizes: "any" },
    ],
    shortcut: "/favicon.ico?v=devhub3",
    apple: [
      { url: "/apple-touch-icon.png?v=devhub3", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/manifest.json?v=devhub3",
  keywords: [
    "Dev Hub",
    "website design",
    "online store builder",
    "restaurant qr menu",
    "booking system",
    "ai customer support",
    "business software",
  ],
  openGraph: {
    title: "Dev Hub | Websites & Business Software",
    description:
      "Launch your website, online store, or custom AI assistant in 48 hours with 100% ownership.",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/logo.svg",
        width: 800,
        height: 250,
        alt: "Dev Hub",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`light h-full antialiased ${dmSans.variable} ${plexMono.variable}`}
      style={{ colorScheme: "light" }}
      suppressHydrationWarning
    >
      <head>
        <link rel="icon" href="/icon-192.png?v=devhub3" sizes="192x192" type="image/png" />
        <link rel="icon" href="/favicon.svg?v=devhub3" type="image/svg+xml" />
        <link rel="shortcut icon" href="/favicon.ico?v=devhub3" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png?v=devhub3" sizes="180x180" />
        <link rel="apple-touch-icon-precomposed" href="/apple-touch-icon.png?v=devhub3" sizes="180x180" />
        <link rel="manifest" href="/manifest.json?v=devhub3" />
        <meta name="msapplication-TileImage" content="/icon-192.png?v=devhub3" />
        <meta name="msapplication-TileColor" content="#09090B" />
        <meta name="theme-color" content="#F4F4F5" />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var seen=sessionStorage.getItem('devhub_intro_seen');var force=window.location.search.indexOf('intro=1')!==-1;if(!seen||force){document.documentElement.classList.add('devhub-intro-active');}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-[#f4f4f5] text-[#09090b] selection:bg-black selection:text-white">
        <ThemeProvider>
          <CartProvider>
            <IntroLoader />
            {children}
            <DevHubAssistantWidget />
          </CartProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
