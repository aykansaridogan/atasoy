"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import styles from "./styles/Brands.module.css";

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

const Brands = () => {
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
              {brands.map((brand, idx) => (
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
