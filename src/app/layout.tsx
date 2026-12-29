import type { Metadata } from "next";
import Script from "next/script";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import { FloatingActions } from "./components/FloatingActions";
import { AnalyticsAndUtmTracker } from "./components/AnalyticsAndUtmTracker";
import ScrollToTop from "./components/ScrollToTop";
import "./globals.css";

import { combinedJsonLdSchema } from "./config/schema";
import { IS_STAGING, STAGING_ROBOTS_META } from "./utils/seo";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hiverift.com"),
  title: "Website Development Company in Delhi NCR, Noida & Gurgaon | HiveRift",
  description:
    "Web development company in Delhi NCR, Noida & Gurgaon. Custom websites, eCommerce, SaaS, and AI solutions for growth-focused businesses.",
  openGraph: {
    title: "HiveRift - Premier Software Engineering & Digital Agency",
    description:
      "HiveRift delivers custom software development, mobile apps, AI/ML solutions, and digital growth services.",
    url: "https://hiverift.com",
    siteName: "HiveRift",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://hiverift.com/logo.png",
        width: 800,
        height: 600,
        alt: "HiveRift - Premier Software Engineering & Digital Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "HiveRift - Premier Software Engineering & Digital Agency",
    description:
      "Custom web development, eCommerce platforms, mobile apps, and digital growth marketing.",
    images: ["https://hiverift.com/logo.png"],
  },
  robots: IS_STAGING
    ? STAGING_ROBOTS_META
    : {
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
  icons: {
    icon: [
      { url: "/favicon.ico?v=2", sizes: "any" },
      { url: "/icon.png?v=2", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/favicon.ico?v=2",
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head suppressHydrationWarning>
        {/* Lightweight inline gtag stub ensures early events queue safely before lazyOnload scripts initialize */}
        <Script id="ga4-config" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-FL7L7KBZRR');
          `}
        </Script>

        {/* Google Analytics 4 */}
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-FL7L7KBZRR"
          strategy="lazyOnload"
        />

        {/* Google Tag Manager */}
        <Script id="gtm-script" strategy="lazyOnload">
          {`
            (function(w,d,s,l,i){
              w[l]=w[l]||[];
              w[l].push({
                'gtm.start': new Date().getTime(),
                event:'gtm.js'
              });

              var f=d.getElementsByTagName(s)[0],
                  j=d.createElement(s),
                  dl=l!='dataLayer' ? '&l='+l : '';

              j.async=true;
              j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;

              f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GT-PLHSKGK5');
          `}
        </Script>

        {/* Facebook Pixel */}
          <Script id="fb-pixel" strategy="lazyOnload">
            {`
            !function(f,b,e,v,n,t,s)
            {
              if(f.fbq)return;
              n=f.fbq=function(){
                n.callMethod
                  ? n.callMethod.apply(n,arguments)
                  : n.queue.push(arguments)
              };
              if(!f._fbq)f._fbq=n;
              n.push=n;
              n.loaded=!0;
              n.version='2.0';
              n.queue=[];
              t=b.createElement(e);
              t.async=!0;
              t.src=v;
              s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s);
            }(
              window,
              document,
              'script',
              'https://connect.facebook.net/en_US/fbevents.js'
            );

            fbq('init', '2034288817486971');
            fbq('track', 'PageView');
          `}
          </Script>

          {/* Schema.org Structured Data (JSON-LD) - Unified Graph */}
          <script
            id="hiverift-schema-graph"
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(combinedJsonLdSchema),
            }}
            suppressHydrationWarning
          />
      </head>

      <body className={`antialiased font-sans ${plusJakartaSans.variable} ${inter.variable} ${plusJakartaSans.className}`} suppressHydrationWarning>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GT-PLHSKGK5"
            height="0"
            width="0"
            style={{
              display: "none",
              visibility: "hidden",
            }}
          />
        </noscript>

        {/* Facebook Pixel (noscript) */}
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=2034288817486971&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>

        <AnalyticsAndUtmTracker />
        <ScrollToTop />
        {children}
        <FloatingActions />
      </body>
    </html>
  );
}