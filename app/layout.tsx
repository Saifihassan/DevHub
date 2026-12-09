import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { ThemeProvider } from "@/context/ThemeContext";
import IntroLoader from "@/components/IntroLoader";
import { SmoothCursor } from "@/components/ui/SmoothCursor";

export const metadata: Metadata = {
  metadataBase: new URL('https://devhub.agency'),
  title: "DEVHUB | Engineering The Future",
  description:
    "DEVHUB — Production-ready digital storefronts, local business platforms, QR booking systems, and autonomous AI engines. Turnkey launch in 48 hours.",
  icons: {
    icon: [
      { url: '/icon-192.png?v=devhub3', sizes: '192x192', type: 'image/png' },
      { url: '/favicon.svg?v=devhub3', type: 'image/svg+xml' },
      { url: '/favicon.ico?v=devhub3', sizes: 'any' },
    ],
    shortcut: '/favicon.ico?v=devhub3',
    apple: [
      { url: '/apple-touch-icon.png?v=devhub3', sizes: '180x180', type: 'image/png' },
    ],
  },
  manifest: '/manifest.json?v=devhub3',
  keywords: [
    "DevHub",
    "DEVHUB",
    "Engineering The Future",
    "ecommerce storefronts",
    "restaurant qr menu",
    "table booking system",
    "ai voice assistant",
    "rag knowledge base",
    "software platforms",
    "digital agency",
  ],
  openGraph: {
    title: "DEVHUB | Engineering The Future",
    description:
      "Launch your high-converting digital platform in 48 hours. Custom storefronts, QR systems, and autonomous AI engines.",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: '/logo.svg',
        width: 800,
        height: 250,
        alt: 'DEVHUB — Engineering The Future',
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
    <html lang="en" className="dark h-full antialiased" style={{ colorScheme: 'dark' }} suppressHydrationWarning>
      <head>
        <link rel="icon" href="/icon-192.png?v=devhub3" sizes="192x192" type="image/png" />
        <link rel="icon" href="/favicon.svg?v=devhub3" type="image/svg+xml" />
        <link rel="shortcut icon" href="/favicon.ico?v=devhub3" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png?v=devhub3" sizes="180x180" />
        <link rel="apple-touch-icon-precomposed" href="/apple-touch-icon.png?v=devhub3" sizes="180x180" />
        <link rel="manifest" href="/manifest.json?v=devhub3" />
        <meta name="msapplication-TileImage" content="/icon-192.png?v=devhub3" />
        <meta name="msapplication-TileColor" content="#000000" />
        <meta name="theme-color" content="#000000" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        {/* Synchronous zero-flash intro lock on every full page load / reload */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{document.documentElement.classList.add('devhub-intro-active');}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-[#000000] text-[#FFFFFF] selection:bg-white selection:text-black">
        <ThemeProvider>
          <CartProvider>
            <SmoothCursor />
            <IntroLoader />
            {children}
          </CartProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
