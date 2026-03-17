"use client";

import React, { useState, useEffect, useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Hero from "@/components/Hero";
import styles from "./page.module.css";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Wind,
  Link as LinkIcon,
  MessageCircle,
  Eye,
  Bus,
  ChevronLeft,
  ChevronRight,
  Shield,
  Headphones,
  Database,
  CheckCircle2
} from "lucide-react";

export default function Home() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: 'start',
    slidesToScroll: 1,
    breakpoints: {
      '(min-width: 1024px)': { slidesToScroll: 4 }
    }
  });

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  // Autoplay Effect
  useEffect(() => {
    if (!emblaApi) return;

    const interval = setInterval(() => {
      emblaApi.scrollNext();
    }, 5000); // 5 seconds autoplay

    return () => clearInterval(interval);
  }, [emblaApi]);

  const services = [
    {
      title: "Proje Çalışmaları",
      desc: "Endüstriyel ve kurumsal projeleriniz için profesyonel projelendirme ve mühendislik hizmetleri.",
      icon: <Wind size={40} />,
      link: "/hizmetler/proje",
      image: "https://www.atasoyelektronik.com.tr/wp-content/uploads/2018/10/slider-03.jpg"
    },
    {
      title: "Yazılım & Entegre",
      desc: "İşyerlerinizde ihtiyaç duyduğunuz yazılım ve paket programlarla zamandan tasarruf edin, akınsoft ile her alana uygun programlarımıza göz atın..",
      icon: <LinkIcon size={40} />,
      link: "/hizmetler/yazilim",
      image: "https://www.atasoyelektronik.com.tr/wp-content/uploads/2018/10/slider-03.jpg"
    },
    {
      title: "Yüz Yüze Teknoloji",
      desc: "Teknolojik dönüşüm yolculuğunuzda yerinde danışmanlık ve direkt teknik destekle her an yanınızdayız.",
      icon: <MessageCircle size={40} />,
      link: "/hizmetler/teknoloji",
      image: "https://www.atasoyelektronik.com.tr/wp-content/uploads/2018/10/slider-03.jpg"
    },
    {
      title: "Geleceği Görüyoruz",
      desc: "Yapay zeka analizli görüntüleme ve akıllı şehir altyapılarıyla yarının güvenliğini bugünden inşa ediyoruz.",
      icon: <Eye size={40} />,
      link: "/hizmetler/gelecek",
      image: "https://www.atasoyelektronik.com.tr/wp-content/uploads/2018/10/slider-03.jpg"
    },
    {
      title: "Okul Yolu",
      desc: "Okul Yolu ile Velilerin İçi Rahat! Akıllı takip sistemleriyle öğrencilerin güvenliğini sağlıyoruz.",
      icon: <Bus size={40} />,
      link: "/hizmetler/güvenlik",
      image: "https://www.atasoyelektronik.com.tr/wp-content/uploads/2018/10/slider-03.jpg"
    }
  ];

  const partners = [
    {
      id: "akinsoft",
      title: "BİZ AKINSOFT'UZ",
      desc: "Kurulduğumuz günden bu yana profesyonel iş anlayışımız, genç ve dinamik kadromuz, insanlığa verdiğimiz değer, hedeflerimiz, ilkelerimizden asla taviz vermeyen yapımız ve dünya çapında yaptığımız çalışmalarla birçok platformda zirvede yer almayı başardık.",
      logo: "https://www.akinsoft.com.tr/logo/images/akinsoft_daire_logo/akinsoft_daire_logo_2.png"
    },
    {
      id: "biges",
      title: "BİGES",
      desc: "Güvenli ve konforlu bir hayat için akıllı ve entegre güvenlik çözümleri üretiyoruz. Biges, kuruluşundan bugüne 20 yılı aşkın sürede, güvenlik ve konfor alanında birçok teknolojiyi Türkiye ile ilk kez buluşturan bir teknoloji şirketidir.",
      logo: "https://bsign.com.tr/img/logolar/biges-logo.png"
    },
    {
      id: "karel",
      title: "KAREL",
      desc: "1986 yılında özgün tasarımlarıyla, Türkiye'de elektronik telefon santralı pazarını yaratmış, Yüzde yüz yerli sermaye ile kurulan Karel, haberleşme elektroniği alanında Türkiye'nin en gelişmiş Ar-Ge'sine ve dünya standartlarında üretim tesis and standartlarına sahiptir.",
      logo: "https://bayi.karel.cloud/static/assets/media/logos/karel-logo.png"
    },
    {
      id: "sunny",
      title: "SUNNY",
      desc: "Türkiye'deki en modern yüzey montaj hatları ile yüksek üretim ihtiyaçlarına cevap verebilecek düzeydedir. Marka; Samsung, ZTE, Digiturk gibi dünyanın ve Türkiye'nin önde gelen şirketlerine hizmet vermeye devam etmektedir.",
      logo: "https://www.sunny.com.tr/wp-content/uploads/2020/07/sunny-logo.png"
    }
  ];

  const brandEmbla = useEmblaCarousel({
    loop: true,
    align: 'start',
    slidesToScroll: 1,
    breakpoints: {
      '(min-width: 768px)': { slidesToScroll: 3 },
      '(min-width: 1024px)': { slidesToScroll: 5 }
    }
  });

  const [brandRef, brandApi] = brandEmbla;

  const stats = [
    { num: "43", label: "TAMAMLANAN PROJELER" },
    { num: "7", label: "DEVAM EDEN PROJELER" },
    { num: "89", label: "ÇALIŞILAN KAMU KURUMLARI" },
    { num: "102", label: "ÇALIŞILAN ÖZEL SEKTÖR" }
  ];

  const brands = [
    { name: "Global Fire", logo: "https://www.atasoyelektronik.com.tr/wp-content/uploads/2018/09/global-150x150.png" },
    { name: "Luxriot", logo: "https://www.luxriot.com/wp-content/uploads/2016/09/bottomLogoSVF.svg" },
    { name: "Biges", logo: "https://bsign.com.tr/img/logolar/biges-logo.png" },
    { name: "Bosch", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Bosch-logo.svg/1280px-Bosch-logo.svg.png" },
    { name: "Zavio", logo: "https://camera-sdk.com/attachments/6727/How_to_connect_to_your_Zavio_IP_camera.png" },
    { name: "Digitus", logo: "https://digitusg.com/wp-content/uploads/2025/07/digitus-logonew-2.png" },
    { name: "Zyxel", logo: "https://upload.wikimedia.org/wikipedia/commons/d/df/Zyxel_Logo.png" },
    { name: "Hikvision", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Hikvision_logo.svg/3840px-Hikvision_logo.svg.png" },
    { name: "Dahua", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Dahua_Technology_logo.svg/1280px-Dahua_Technology_logo.svg.png" },
    { name: "Panasonic", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Panasonic_logo_%28Blue%29.svg/1280px-Panasonic_logo_%28Blue%29.svg.png" },
    { name: "Karel", logo: "https://bayi.karel.cloud/static/assets/media/logos/karel-logo.png" },
    { name: "Akınsoft", logo: "https://www.akinsoft.com.tr/logo/images/akinsoft_daire_logo/akinsoft_daire_logo_2.png" },
    { name: "Sunny", logo: "https://www.sunny.com.tr/wp-content/uploads/2020/07/sunny-logo.png" }
  ];

  // Brand Autoplay Effect
  useEffect(() => {
    if (!brandApi) return;
    const interval = setInterval(() => {
      brandApi.scrollNext();
    }, 4000);
    return () => clearInterval(interval);
  }, [brandApi]);

  return (
    <div className={styles.page}>
      <Hero />

      {/* Services Section */}
      <section className={styles.servicesSection}>
        <div className="container">
          <motion.div 
            className={styles.servicesHeader}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className={styles.titleWrapper}>
              <div className={styles.topLine}></div>
              <h2>SUNDUĞUMUZ HİZMETLER</h2>
              <span className={styles.subtitle}>NELER YAPARIZ...</span>
              <div className={styles.bottomLine}></div>
            </div>

            <div className={styles.navButtons}>
              <button className={styles.navBtn} onClick={scrollPrev}>
                <ChevronLeft size={24} />
              </button>
              <button className={styles.navBtn} onClick={scrollNext}>
                <ChevronRight size={24} />
              </button>
            </div>
          </motion.div>

          <div className={styles.embla} ref={emblaRef}>
            <div className={styles.emblaContainer}>
              {services.map((service, idx) => (
                <div key={idx} className={styles.emblaSlide}>
                  <motion.div
                    className={styles.modernCard}
                    whileHover="hover"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, margin: "-50px" }}
                    transition={{ duration: 0.6, delay: idx * 0.1 }}
                  >
                    <div className={styles.cardStatic}>
                      <motion.div
                        className={styles.cardIcon}
                        variants={{
                          initial: { scale: 1 },
                          hover: { scale: 1.1, color: "var(--primary)" }
                        }}
                      >
                        {service.icon}
                      </motion.div>
                      <h3 className={styles.cardTitle}>{service.title}</h3>
                    </div>

                    <motion.div
                      className={styles.cardHover}
                      variants={{
                        initial: { opacity: 0 },
                        hover: { opacity: 1 }
                      }}
                      transition={{ duration: 0.4 }}
                    >
                      <div className={styles.hoverBg}>
                        <Image src={service.image} alt={service.title} fill className={styles.hoverImg} />
                        <div className={styles.hoverOverlay}></div>
                      </div>
                      <div className={styles.hoverContent}>
                        <div className={styles.hoverHeader}>
                          <motion.div
                            className={styles.hoverIcon}
                            variants={{
                              initial: { y: -20, opacity: 0 },
                              hover: { y: 0, opacity: 1 }
                            }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                          >
                            {service.icon}
                          </motion.div>
                          <motion.h3
                            className={styles.hoverTitle}
                            variants={{
                              initial: { y: 10, opacity: 0 },
                              hover: { y: 0, opacity: 1 }
                            }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                          >
                            {service.title}
                          </motion.h3>
                          <motion.div
                            className={styles.hoverLine}
                            variants={{
                              initial: { scaleX: 0 },
                              hover: { scaleX: 1 }
                            }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                          ></motion.div>
                        </div>
                        <motion.p
                          className={styles.hoverDesc}
                          variants={{
                            initial: { opacity: 0, y: 10 },
                            hover: { opacity: 1, y: 0 }
                          }}
                          transition={{ duration: 0.5, delay: 0.4 }}
                        >
                          {service.desc}
                        </motion.p>
                        <motion.div
                          variants={{
                            initial: { opacity: 0, scale: 0.9 },
                            hover: { opacity: 1, scale: 1 }
                          }}
                          transition={{ duration: 0.5, delay: 0.5 }}
                        >
                          <Link href={service.link} className={styles.hoverLink}>
                            Detaylı Bilgi
                          </Link>
                        </motion.div>
                      </div>
                    </motion.div>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Solution Partners Section */}
      <section className={styles.solutionPartners}>
        <div className="container">
          <motion.div 
            className={styles.servicesHeader}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className={styles.titleWrapper}>
              <div className={styles.topLine}></div>
              <h2>ÇÖZÜM ORTAKLARIMIZ</h2>
              <span className={styles.subtitle}>GÜCÜMÜZE GÜÇ KATAN ÇÖZÜM ORTAKLARIMIZ...</span>
              <div className={styles.bottomLine}></div>
            </div>
          </motion.div>

          <div className={styles.partnersGrid}>
            <div className={styles.partnersGroup}>
              <motion.div
                className={styles.pFeatureImg}
                initial={{ opacity: 0, scale: 0.9, y: 40 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: false, margin: "-50px" }}
                transition={{ duration: 0.8 }}
              >
                <Image
                  src="https://www.atasoyelektronik.com.tr/wp-content/uploads/2018/10/cozum_odakli_ol_-1024x427.jpg"
                  alt="Partnership"
                  fill
                  style={{ objectFit: 'cover' }}
                />
              </motion.div>

              <div className={styles.pCardsRow}>
                <motion.div
                  className={styles.partnerTextCard}
                  initial={{ opacity: 0, x: -30, y: 30 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: false, margin: "-50px" }}
                  transition={{ duration: 0.6 }}
                >
                  <div className={styles.pLogoS}>
                    <Image src={partners[0].logo} alt="" width={100} height={40} style={{ objectFit: 'contain' }} />
                  </div>
                  <h3>{partners[0].title}</h3>
                  <p>{partners[0].desc}</p>
                </motion.div>

                <motion.div
                  className={styles.partnerTextCard}
                  initial={{ opacity: 0, x: -30, y: 30 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: false, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                >
                  <div className={styles.pLogoS}>
                    <Image src={partners[1].logo} alt="" width={100} height={40} style={{ objectFit: 'contain' }} />
                  </div>
                  <h3>{partners[1].title}</h3>
                  <p>{partners[1].desc}</p>
                </motion.div>
              </div>
            </div>

            <div className={styles.partnersGroup}>
              <div className={styles.pCardsRow}>
                <motion.div
                  className={styles.partnerTextCard}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, margin: "-50px" }}
                  transition={{ duration: 0.6 }}
                >
                  <div className={styles.pLogoS}>
                    <Image src={partners[2].logo} alt="" width={100} height={40} style={{ objectFit: 'contain' }} />
                  </div>
                  <h3>{partners[2].title}</h3>
                  <p>{partners[2].desc}</p>
                </motion.div>

                <motion.div
                  className={styles.partnerTextCard}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                >
                  <div className={styles.pLogoS}>
                    <Image src={partners[3].logo} alt="" width={100} height={40} style={{ objectFit: 'contain' }} />
                  </div>
                  <h3>{partners[3].title}</h3>
                  <p>{partners[3].desc}</p>
                </motion.div>
              </div>

              <motion.div
                className={styles.pFeatureImg}
                initial={{ opacity: 0, scale: 0.9, y: 40 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: false, margin: "-50px" }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <Image
                  src="https://www.atasoyelektronik.com.tr/wp-content/uploads/2018/10/eticarettecozumortaklari.jpg"
                  alt="Teamwork"
                  fill
                  style={{ objectFit: 'cover' }}
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className={styles.statsSection}>
        <div className="container">
          <div className={styles.statsGrid}>
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                className={styles.statBox}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
              >
                <div className={styles.statNumWrapper}>
                  <span className={styles.statNum}>{stat.num}</span>
                </div>
                <span className={styles.statLabel}>{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Brands Carousel Section (Markalar) */}
      <section className={styles.brandsCarouselSection}>
        <div className="container">
          <motion.div 
            className={styles.servicesHeader}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className={styles.titleWrapper}>
              <div className={styles.topLine}></div>
              <h2>MARKALAR</h2>
              <span className={styles.subtitle}>ZAYIF AKIM / YAPISAL KABLOLAMA / GÜVENLİK / YAZILIM</span>
              <div className={styles.bottomLine}></div>
            </div>
          </motion.div>

          <motion.div 
            className={styles.brandCarouselWrapper}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <button className={`${styles.brandNavBtn} ${styles.prev}`} onClick={() => brandApi?.scrollPrev()}>
              <ChevronLeft size={24} />
            </button>
            <div className={styles.brandEmbla} ref={brandRef}>
              <div className={styles.brandEmblaContainer}>
                {brands.map((brand, idx) => (
                  <div key={idx} className={styles.brandSlide}>
                    <div className={styles.brandLogoInner}>
                      <Image src={brand.logo} alt={brand.name} width={180} height={70} style={{ objectFit: 'contain' }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <button className={`${styles.brandNavBtn} ${styles.next}`} onClick={() => brandApi?.scrollNext()}>
              <ChevronRight size={24} />
            </button>
          </motion.div>
        </div>
      </section>


    </div>
  );
}
