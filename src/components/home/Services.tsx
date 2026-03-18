"use client";

import React, { cloneElement, useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import {
  Wind,
  Link as LinkIcon,
  MessageCircle,
  Eye,
  Bus,
  ChevronLeft,
  ChevronRight,
  ShieldCheck
} from "lucide-react";
import styles from "./styles/Services.module.css";

const ServiceCard = ({ service, idx }: { service: any, idx: number }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className={styles.emblaSlide}>
      <motion.div
        className={styles.modernCard}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: idx * 0.1 }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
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

        <AnimatePresence>
          {isHovered && (
            <motion.div
              className={styles.cardHover}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className={styles.hoverBg}>
                <Image src={service.image} alt={service.title} fill className={styles.hoverImg} />
                <div className={styles.hoverOverlay}></div>
              </div>
              <div className={styles.hoverContent}>
                <div className={styles.hoverHeader}>
                  <motion.div
                    className={styles.hoverIcon}
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                  >
                    {service.icon}
                  </motion.div>
                  <motion.h3
                    className={styles.hoverTitle}
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    {service.title}
                  </motion.h3>
                  <motion.div
                    className={styles.hoverLine}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.3 }}
                  ></motion.div>
                </div>
                <motion.p
                  className={styles.hoverDesc}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  {service.desc}
                </motion.p>
                <div style={{ marginTop: 10 }}>
                  <Link href={service.link} className={styles.hoverLink}>
                    Detaylı Bilgi
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

const Services = () => {
  const [servicesData, setServicesData] = useState<any[]>([]);

  const getIcon = (title: string) => {
    if (title.includes("Proje")) return <Wind size={40} />;
    if (title.includes("Yazılım")) return <LinkIcon size={40} />;
    if (title.includes("Teknoloji")) return <MessageCircle size={40} />;
    if (title.includes("Okul")) return <Bus size={40} />;
    if (title.includes("Gelecek") || title.includes("Göre")) return <Eye size={40} />;
    return <ShieldCheck size={40} />;
  };

  useEffect(() => {
    fetch('/api/content')
      .then(res => res.json())
      .then(data => {
        if (data.services) {
          const mapped = data.services.map((s: any) => ({
            ...s,
            icon: getIcon(s.title)
          }));
          setServicesData(mapped);
        }
      });
  }, []);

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
            {servicesData.map((service, idx) => (
              <ServiceCard key={idx} service={service} idx={idx} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
