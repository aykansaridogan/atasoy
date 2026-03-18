"use client";

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import styles from './About.module.css';

export default function KurumsalPage() {
  const years = [
    { year: 1992, title: "Kuruluş", desc: "Uğur ATASOY ve Mustafa ATASOY tarafından teknik servis ve seslendirme sistemleri üzerine Atasoy Elektronik olarak temeller atıldı." },
    { year: 2000, title: "Simav'da Bir İlk", desc: "Elektronik ürün satışı ve servisliği anlamında; Kütahya Simav'da hem satış hem servis sağlayan tek firma başarısı." },
    { year: 2010, title: "ATS Kurumsallaşma", desc: "ATS (Atasoy Teknoloji Sistemleri) adıyla kurumsallaşma ve markalaşma yolunda dev bir adım atıldı." },
    { year: "2010+", title: "Geleceğin Teknolojisi", desc: "Zayıf akım, yapısal kablolama, güvenlik ve ERP yazılım alanlarında uzman kadro ile sektöre yön verilmeye başlandı." }
  ];

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <div className={styles.aboutPage}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "AboutPage",
            "mainEntity": {
              "@type": "Organization",
              "name": "Atasoy Teknoloji Sistemleri",
              "foundingDate": "1992",
              "founders": [
                { "@type": "Person", "name": "Uğur ATASOY" },
                { "@type": "Person", "name": "Mustafa ATASOY" }
              ],
              "description": "1992 yılında kurulan, zayıf akım ve güvenlik sistemlerinde uzmanlaşmış kurumsal teknoloji firması."
            }
          })
        }}
      />
      {/* Hero Section */}
      <section className={styles.aboutHero}>
        <div className={styles.heroImgWrapper}>
          <motion.div 
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5 }}
            className="w-full h-full relative"
          >
            <Image 
              src="/images/about-hero.png" 
              alt="Atasoy Teknoloji Sistemleri Kurumsal Sayfa Görseli" 
              fill 
              className={styles.heroImg} 
              priority
            />
          </motion.div>
          <div className={styles.heroOverlay}></div>
        </div>
        <div className={`container ${styles.heroContent}`}>
          <motion.span 
            className={styles.badge}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            Kurumsal Mirasımız
          </motion.span>
          <motion.h1 
            className={styles.heroTitle}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            Geleceği Güvenle <br /><span>Tasarlıyoruz</span>
          </motion.h1>
          <motion.p 
            className={styles.historyPara}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            1992'den bugüne, teknolojinin kalbinde bir başarı hikayesi.
          </motion.p>
        </div>
      </section>

      {/* Main Content / History */}
      <section className={styles.historySection}>
        <div className={`container ${styles.historyGrid}`}>
          <motion.div 
            className={styles.historyText}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, margin: "-100px" }}
            variants={variants}
          >
            <h2 className={styles.historyHeading}>Köklü Geçmiş, <br /><span>Modern Gelecek</span></h2>
            <div className={styles.historyPara}>
              Atasoy Teknoloji Sistemleri <strong>1992 yılında</strong> Uğur ATASOY ve Mustafa ATASOY tarafından teknik servis ve seslendirme sistemleri üzerine Atasoy Elektronik olarak kurulmuştur. 
            </div>
            <div className={styles.historyPara}>
              Firmamız kısa sürede kalitesi ve bilgisiyle kendisini kanıtlamış olup, kalite ve güvenin değişmez adresi olmuştur. Firmamız <strong>2000 yılında</strong> elektronik ürün satışı ve servisliği anlamında; Kütahya ili Simav ilçesinde bir ilki gerçekleştirip hem satış hem de servisliğini yapan tek firma olarak dikkatleri üzerine çekmiştir.
            </div>
            <div className={styles.highlightBox}>
              <motion.p 
                className={styles.highlightText}
                initial={{ x: -20, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: false }}
                transition={{ delay: 0.3 }}
              >
                "Güvenlik sektöründeki ilk adımlarını ise 2000’li yılların ortalarında atarak kendisinden sıkça söz ettirmiş, kalite ve güven denince akla gelen ilk ve tek adres olmuştur."
              </motion.p>
            </div>
          </motion.div>

          <motion.div 
            className={styles.historyImage}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <div className={styles.imgFrame}></div>
            <Image 
              src="https://www.atasoyelektronik.com.tr/wp-content/uploads/2018/10/cozum_odakli_ol_-1024x427.jpg" 
              alt="Atasoy Teknoloji Ofis" 
              fill 
              style={{ objectFit: 'cover' }}
            />
          </motion.div>
        </div>
      </section>

      {/* Evolution Section - Timeline */}
      <section className={styles.milestones}>
        <div className="container">
          <motion.div 
            className={styles.historyText} 
            style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 60px auto' }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, margin: "-100px" }}
            variants={variants}
          >
            <h2 className={styles.historyHeading}>Bir Vizyonun <span>Evrimi</span></h2>
            <p className={styles.historyPara}>
              2010 yılında kurumsallaşma adına <strong>Ats (Atasoy Teknoloji Sistemleri)</strong> olarak şirketleşen firmamız, branşlaşmış olduğu her alanda uzman ekibiyle kalitenin vazgeçilmezi olmuştur.
            </p>
          </motion.div>

          <div className={styles.timelineContainer}>
            <div className={styles.timelineLine}>
              <motion.div 
                className={styles.timelineLineInner}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: false }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              ></motion.div>
            </div>

            <div className={styles.timelineItemsGrid}>
              {years.map((mile, i) => (
                <motion.div 
                  key={i} 
                  className={styles.timelineItem}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: false, margin: "-100px" }}
                  variants={{
                    hidden: { opacity: 0, y: i % 2 === 0 ? 30 : -30 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.8, delay: i * 0.2 } }
                  }}
                >
                  <motion.div 
                    className={styles.timelineNode}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: false }}
                    transition={{ delay: i * 0.2 + 0.4 }}
                  ></motion.div>
                  <div className={styles.timelineContent}>
                    <span className={styles.year}>{mile.year}</span>
                    <h3 className={styles.mileTitle}>{mile.title}</h3>
                    <p className={styles.mileDesc}>{mile.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
