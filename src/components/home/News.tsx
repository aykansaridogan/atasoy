'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, User } from 'lucide-react';
import styles from './styles/News.module.css';

const News = () => {
  const newsItems = [
    {
      id: 1,
      category: 'Kurumsal',
      title: 'Atasoy Teknoloji’den 30. Yıla Özel Yeni Vizyon ve Güvenlik Çözümleri',
      date: '18 Mart 2024',
      author: 'Uğur Atasoy',
      excerpt: '1992’den bugüne süregelen teknoloji yolculuğumuzda, müşterilerimize daha güvenli bir gelecek sunmak için yeni nesil çözümlerimizi duyuruyoruz.',
      image: 'https://www.atasoyelektronik.com.tr/wp-content/uploads/2018/10/cozum_odakli_ol_-1024x427.jpg'
    },
    {
      id: 2,
      category: 'Teknoloji',
      title: 'Akınsoft ERP Çözümlerinde Kütahya Bölge Uzmanlığı',
      date: '12 Mart 2024',
      author: 'Mustafa Atasoy',
      excerpt: 'İşletmelerin dijital dönüşüm süreçlerini hızlandıran ERP yazılımlarımızla verimliliği artırıyoruz. Detaylı teknik destek hizmetimiz devam ediyor.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 3,
      category: 'Güvenlik',
      title: 'Yüksek Çözünürlüklü CCTV Sistemleri ile Maksimum Koruma',
      date: '05 Mart 2024',
      author: 'Teknik Ekip',
      excerpt: 'Endüstriyel tesisler ve konutlar için geliştirdiğimiz yeni nesil kamera sistemleri ile güvenliğinizi en üst düzeye çıkarın.',
      image: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&q=80&w=800'
    }
  ];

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
