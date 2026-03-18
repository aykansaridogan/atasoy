"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import styles from "./styles/Stats.module.css";

const Stats = () => {
  const [statsData, setStatsData] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/content')
      .then(res => res.json())
      .then(data => {
        if (data.stats) setStatsData(data.stats);
      });
  }, []);
  return (
    <section className={styles.statsSection}>
      <div className="container">
        <div className={styles.statsGrid}>
          {statsData.map((stat: any, idx: number) => (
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
