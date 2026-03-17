"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import styles from "./styles/Partners.module.css";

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

const Partners = () => {
  return (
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
                style={{ objectFit: "cover" }}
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
                  <Image src={partners[0].logo} alt="" width={100} height={40} style={{ objectFit: "contain" }} />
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
                  <Image src={partners[1].logo} alt="" width={100} height={40} style={{ objectFit: "contain" }} />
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
                  <Image src={partners[2].logo} alt="" width={100} height={40} style={{ objectFit: "contain" }} />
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
                  <Image src={partners[3].logo} alt="" width={100} height={40} style={{ objectFit: "contain" }} />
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
                style={{ objectFit: "cover" }}
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partners;
