"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import styles from "./styles/Brands.module.css";

const Brands = () => {
  const [brandsData, setBrandsData] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/content')
      .then(res => res.json())
      .then(data => {
        if (data.brands) setBrandsData(data.brands);
      });
  }, []);

  const [brandRef, brandApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    slidesToScroll: 1,
    breakpoints: {
      "(min-width: 768px)": { slidesToScroll: 3 },
      "(min-width: 1024px)": { slidesToScroll: 5 }
    }
  });

  useEffect(() => {
    if (!brandApi) return;
    const interval = setInterval(() => {
      brandApi.scrollNext();
    }, 4000);
    return () => clearInterval(interval);
  }, [brandApi]);

  return (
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
              {brandsData.map((brand: any, idx: number) => (
                <div key={idx} className={styles.brandSlide}>
                  <div className={styles.brandLogoInner}>
                    <Image src={brand.logo} alt={brand.name} width={180} height={70} style={{ objectFit: "contain" }} />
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
  );
};

export default Brands;
