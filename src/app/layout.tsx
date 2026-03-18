import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.atasoyelektronik.com.tr"),
  title: {
    default: "Atasoy Teknoloji Sistemleri | Zayıf Akım ve Güvenlik Çözümleri",
    template: "%s | Atasoy Teknoloji",
  },
  description: "Atasoy Teknoloji Sistemleri - Kütahya'da 20+ yıllık tecrübeyle CCTV, Yangın Alarmı, Akınsoft Yazılım ve Karel Santral çözümleri sunuyoruz.",
  keywords: ["Atasoy Teknoloji", "Güvenlik Sistemleri", "CCTV", "Akınsoft", "Karel", "Zayıf Akım", "Yangın Alarmı", "Kütahya Güvenlik"],
  authors: [{ name: "Atasoy Teknoloji" }],
  creator: "Atasoy Teknoloji",
  publisher: "Atasoy Teknoloji",
  alternates: {
    canonical: "https://www.atasoyelektronik.com.tr",
  },
  icons: {
    icon: "https://www.atasoyelektronik.com.tr/wp-content/uploads/2018/10/favicon.ico",
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "https://www.atasoyelektronik.com.tr",
    title: "Atasoy Teknoloji Sistemleri | Zayıf Akım ve Güvenlik Çözümleri",
    description: "Endüstriyel güvenlik, zayıf akım ve kurumsal yazılım çözümlerinde profesyonel hizmet.",
    siteName: "Atasoy Teknoloji Sistemleri",
    images: [
      {
        url: "https://www.atasoyelektronik.com.tr/wp-content/uploads/2018/01/basis-logo-light-x2-3-2.png",
        width: 1200,
        height: 630,
        alt: "Atasoy Teknoloji Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Atasoy Teknoloji Sistemleri",
    description: "Güvenlik ve Teknoloji Çözümleri",
    images: ["https://www.atasoyelektronik.com.tr/wp-content/uploads/2018/01/basis-logo-light-x2-3-2.png"],
  },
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${inter.variable} ${outfit.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "Atasoy Teknoloji Sistemleri",
              "image": "https://www.atasoyelektronik.com.tr/wp-content/uploads/2018/01/basis-logo-light-x2-3-2.png",
              "@id": "https://www.atasoyelektronik.com.tr",
              "url": "https://www.atasoyelektronik.com.tr",
              "telephone": "+902743330287",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Cumhuriyet Cad. No:123",
                "addressLocality": "Kütahya",
                "postalCode": "43000",
                "addressCountry": "TR"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 39.4187,
                "longitude": 29.9857
              },
              "openingHoursSpecification": {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday"
                ],
                "opens": "09:00",
                "closes": "18:00"
              },
              "sameAs": [
                "https://www.facebook.com/atasoyteknoloji",
                "https://www.instagram.com/atasoyteknoloji",
                "https://www.linkedin.com/company/atasoy-teknoloji"
              ]
            })
          }}
        />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
