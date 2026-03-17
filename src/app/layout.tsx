import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Atasoy Teknoloji Sistemleri | Zayıf Akım ve Güvenlik Çözümleri",
  description: "Atasoy Teknoloji Sistemleri - CCTV, Yangın Alarmı, Yapısal Kablolama ve Kurumsal Yazılım Çözümleri. Profesyonel elektronik sistemler.",
  keywords: "Atasoy Teknoloji, Güvenlik Sistemleri, CCTV, Akınsoft, Karel, Zayıf Akım, Yangın Alarmı, Kütahya Güvenlik",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
