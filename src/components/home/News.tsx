'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, User } from 'lucide-react';
import styles from './styles/News.module.css';

const News = () => {
  const [newsItems, setNewsItems] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/content')
      .then(res => res.json())
      .then(data => {
        if (data.news) setNewsItems(data.news);
      });
  }, []);

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
  };

  return (
    <section className={styles.newsSection}>
      <div className="container">
        <div className={styles.sectionHeader}>
          <motion.h2
            className="section-title"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={variants}
          >
            Haberler & <span>Duyurular</span>
          </motion.h2>
          <motion.p
            className="section-desc"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={variants}
          >
            Sektörel gelişmelerden ve kurumsal haberlerimizden haberdar olun.
          </motion.p>
        </div>

        <div className={styles.newsGrid}>
          {newsItems.map((item, i) => (
            <motion.article
              key={item.id}
              className={styles.newsCard}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: 0.6,
                    delay: i * 0.1,
                    ease: "easeOut"
                  }
                }
              }}
            >
              <div className={styles.imageWrapper}>
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className={styles.newsImage}
                />
                <span className={styles.categoryBadge}>{item.category}</span>
              </div>

              <div className={styles.newsBody}>
                <span className={styles.date}>
                  <Calendar size={14} style={{ marginRight: '5px' }} />
                  {item.date}
                </span>
                <Link href={`/haberler/${item.id}`}>
                  <h3 className={styles.newsTitle}>{item.title}</h3>
                </Link>
                <p className={styles.newsExcerpt}>{item.excerpt}</p>
                <Link href={`/haberler/${item.id}`} className={styles.readMore}>
                  Devamını Oku
                  <ArrowRight size={16} />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default News;
