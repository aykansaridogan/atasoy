"use client";

import React, { cloneElement, useCallback, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import {
  Wind,
  Link as LinkIcon,
  MessageCircle,
  Eye,
  Bus,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import styles from "./styles/Services.module.css";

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

const Services = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    slidesToScroll: 1,
    breakpoints: {
      "(min-width: 1024px)": { slidesToScroll: 4 }
    }
  });

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const interval = setInterval(() => {
      emblaApi.scrollNext();
    }, 5000);
    return () => clearInterval(interval);
  }, [emblaApi]);

  return (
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
                  initial="hidden"
                  whileInView="visible"
                  whileHover="hover"
                  viewport={{ once: false, margin: "-50px" }}
                  variants={{
                    hidden: { opacity: 0, y: 40 },
                    visible: { opacity: 1, y: 0 }
                  }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                >
                  <div className={styles.cardStatic}>

                    <div className={styles.staticIconContainer}>
                      {cloneElement(service.icon as any, {
                        size: 54,
                        strokeWidth: 1.2,
                        className: styles.staticIcon
                      })}
                    </div>
                    <h3 className={styles.cardTitle}>{service.title}</h3>
                    <div className={styles.cardDivider}></div>
                    <div className={styles.cardBottomLabel}>
                      <span>KEŞFEDİN</span>
                      <div className={styles.smallArrow}></div>
                    </div>
                  </div>

                  <motion.div
                    className={styles.cardHover}
                    initial="initial"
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
  );
};

export default Services;
