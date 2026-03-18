"use client";

import React, { useState, useEffect, useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Sparkles, ShieldCheck, Zap } from 'lucide-react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import styles from './styles/Hero.module.css';

const slides = [
  {
    id: 1,
    badge: "Teknoloji & Güvenlik Çözümleri",
    title: "Geleceğin Güvenlik",
    titleAccent: "Altyapısını",
    titleSuffix: "Kuruyoruz",
    description: "Zayıf akım sistemlerinden kurumsal yazılım çözümlerine kadar endüstriyel standartlarda profesyonel hizmet sunuyoruz.",
    image: "https://www.atasoyelektronik.com.tr/wp-content/uploads/2018/10/slider-03.jpg",
    ctaPrimary: { text: "Hizmetlerimizi Keşfedin", link: "/hizmetler" },
    icon: <ShieldCheck size={20} />,
    type: "standard"
  },
  {
    id: 2,
    badge: "Akınsoft Kütahya Bölge Bayi",
    title: "Akınsoft Yazılım",
    titleAccent: "Çözümleriyle",
    titleSuffix: "Tanışın",
    description: "İşletmenizi dijital dünyaya taşıyan ERP ve otomasyon sistemleri. ATS güvencesiyle sınırsız destek ve yerinde kurulum hizmeti.",
    image: "https://www.atasoyelektronik.com.tr/wp-content/uploads/2018/10/slider-03.jpg",
    logo: "https://atasoyelektronik.com.tr/wp-content/uploads/2018/09/akinsoft_logo_daire.png",
    ctaPrimary: { text: "Yazılımları İnceleyin", link: "/hizmetler/yazilim" },
    icon: <Zap size={20} />,
    type: "partner"
  },
  {
    id: 3,
    badge: "Biges Güvenli Hayat Ortağı",
    title: "Güvenli ve Konforlu",
    titleAccent: "Yaşam",
    titleSuffix: "Çözümleri",
    description: "Akıllı ve entegreli sistemlerle yaşam alanlarınızı daha güvenli hale getiriyoruz. Biges teknolojisi ve ATS tecrübesiyle.",
    image: "https://www.atasoyelektronik.com.tr/wp-content/uploads/2018/10/slider-03.jpg",
    logo: "https://www.atasoyelektronik.com.tr/wp-content/uploads/2018/03/biges-logo2.png",
    ctaPrimary: { text: "Sistemleri İnceleyin", link: "/hizmetler" },
    icon: <Sparkles size={20} />,
    type: "partner"
  },
  {
    id: 4,
    badge: "Karel Yetkili Satıcı & Servis",
    title: "İletişimde Kesintisiz",
    titleAccent: "Çözümler",
    titleSuffix: "Sunuyoruz",
    description: "Türkiye'de 700.000+ İşletme, Dünya'da 12 Milyon+ Kişinin İletişimini Karel ve ATS Güvencesiyle Sağlıyoruz.",
    image: "https://www.atasoyelektronik.com.tr/wp-content/uploads/2018/10/slider-03.jpg",
    logo: "https://www.voipteknoloji.com/wp-content/uploads/2017/03/KAREL-IP-SANTRAL-VE-TELEFON-LOGO.png",
    ctaPrimary: { text: "Çözümleri İnceleyin", link: "/hizmetler" },
    icon: <Zap size={20} />,
    type: "partner"
  }
];

const Hero = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, duration: 80 });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setProgress(0); // Reset progress on manual change
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          emblaApi.scrollNext();
          return 0;
        }
        return prev + 1;
      });
    }, 80); // 8 seconds total (80ms * 100)
    
    return () => clearInterval(interval);
  }, [emblaApi, onSelect]);

  const splitTitle = (text: string) => text.split(" ");

  const maskVariants: Variants = {
    hidden: { y: "100%", opacity: 0 },
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      transition: {
        duration: 1.2,
        ease: [0.16, 1, 0.3, 1] as any,
        delay: 0.4 + i * 0.1
      }
    })
  };

  const fadeUpVariants: Variants = {
    hidden: { y: 40, opacity: 0, filter: "blur(10px)" },
    visible: { 
      y: 0, 
      opacity: 1, 
      filter: "blur(0px)",
      transition: { duration: 1, ease: "easeOut", delay: 0.8 }
    }
  };

  const partnerLogoVariants: Variants = {
    hidden: { scale: 0, opacity: 0, rotate: -20 },
    visible: { 
      scale: 1, 
      opacity: 1, 
      rotate: 0,
      transition: { type: "spring", stiffness: 100, damping: 15, delay: 0.3 }
    }
  };

  return (
    <section className={styles.hero}>
      {/* Dynamic Background Noise & Lighting */}
      <div className={styles.noiseOverlay}></div>
      <div className={styles.lightBeam}></div>
      <div className={styles.lightBlob}></div>
      <div className={styles.lightBlob2}></div>

      <div className={styles.embla} ref={emblaRef}>
        <div className={styles.emblaContainer}>
          {slides.map((slide, index) => (
            <div className={styles.emblaSlide} key={slide.id}>
              <div className={styles.slideBg}>
                <motion.div 
                  className={styles.bgMoveWrapper}
                  initial={{ scale: 1.2, filter: "blur(20px)" }}
                  animate={{ 
                    scale: selectedIndex === index ? 1.05 : 1.2,
                    filter: selectedIndex === index ? "blur(0px)" : "blur(20px)",
                    opacity: selectedIndex === index ? 0.08 : 0
                  }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                >
                  <Image src={slide.image} alt={slide.title} fill className={styles.bgImg} priority />
                </motion.div>
                <div className={styles.overlay}></div>
              </div>

              <div className={`container ${styles.slideContent}`}>
                <AnimatePresence mode="wait">
                  {selectedIndex === index && (
                    <div className={styles.contentWrapper}>
                      <div className={styles.topInfo}>
                        {slide.type === 'partner' && (
                          <motion.div 
                            className={styles.partnerLogoWrapper}
                            variants={partnerLogoVariants}
                            initial="hidden"
                            animate="visible"
                          >
                            <div className={styles.logoCircle}>
                              <Image 
                                src={slide.logo!} 
                                alt={`${slide.badge} Logo`} 
                                width={160} 
                                height={160} 
                                quality={100}
                                unoptimized
                                className={styles.partnerLogoImg} 
                              />
                            </div>
                          </motion.div>
                        )}
                        
                        <motion.div 
                          className={styles.badgeWrapper}
                          initial={{ x: -30, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: 0.5 }}
                        >
                          <span className={styles.badgeIcon}>{slide.icon}</span>
                          <span className={styles.badgeText}>{slide.badge}</span>
                        </motion.div>
                      </div>
                      
                      <div className={styles.titleContainer}>
                        <h1 className={styles.title}>
                          {splitTitle(slide.title).map((word, i) => (
                            <span key={i} className={styles.wordMask}>
                              <motion.span 
                                custom={i} 
                                variants={maskVariants} 
                                initial="hidden" 
                                animate="visible" 
                                exit="hidden"
                                className={styles.word}
                              >
                                {word}&nbsp;
                              </motion.span>
                            </span>
                          ))}
                          <br />
                          <span className={styles.wordMask}>
                            <motion.span 
                              custom={3} 
                              variants={maskVariants} 
                              initial="hidden" 
                              animate="visible" 
                              exit="hidden"
                              className={styles.accent}
                            >
                              {slide.titleAccent}&nbsp;
                            </motion.span>
                          </span>
                          <span className={styles.wordMask}>
                            <motion.span 
                              custom={4} 
                              variants={maskVariants} 
                              initial="hidden" 
                              animate="visible" 
                              exit="hidden"
                              className={styles.word}
                            >
                              {slide.titleSuffix}
                            </motion.span>
                          </span>
                        </h1>
                      </div>
                      
                      <motion.p className={styles.description} variants={fadeUpVariants} initial="hidden" animate="visible">
                        {slide.description}
                      </motion.p>
                      
                      <motion.div className={styles.cta} variants={fadeUpVariants} initial="hidden" animate="visible">
                        <Link href={slide.ctaPrimary.link} className={styles.premiumBtn}>
                          <span className={styles.btnLabel}>{slide.ctaPrimary.text}</span>
                          <span className={styles.btnArrow}>
                            <ArrowRight size={20} />
                          </span>
                        </Link>
                      </motion.div>
                    </div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modern Progress Track */}
      <div className={styles.progressTrack}>
        <div className={styles.progressContainer}>
          <div className={styles.progressLabel}>0{selectedIndex + 1} / 0{slides.length}</div>
          <div className={styles.progressBar}>
            <motion.div 
              className={styles.progressFill} 
              animate={{ width: `${progress}%` }} 
              transition={{ ease: "linear" }}
            />
          </div>
        </div>
      </div>

      <div className={styles.heroFooter}>
        <div className="container">
          <div className={styles.statsRow}>
            {["Deneyim", "Başarılı Proje", "Müşteri Güveni"].map((label, i) => (
              <motion.div 
                key={label}
                className={styles.statItem}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.8, delay: 1 + i * 0.1 }}
              >
                <div className={styles.statInfo}>
                  <span className={styles.statNum}>{i === 0 ? "20+" : i === 1 ? "500+" : "100%"}</span>
                  <span className={styles.statLabel}>{label}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
