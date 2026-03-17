"use client";

import React from "react";
import { motion } from "framer-motion";
import styles from "./styles/Stats.module.css";

const stats = [
  { num: "43", label: "TAMAMLANAN PROJELER" },
  { num: "7", label: "DEVAM EDEN PROJELER" },
  { num: "89", label: "ÇALIŞILAN KAMU KURUMLARI" },
  { num: "102", label: "ÇALIŞILAN ÖZEL SEKTÖR" }
];

const Stats = () => {
  return (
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
  );
};

export default Stats;
