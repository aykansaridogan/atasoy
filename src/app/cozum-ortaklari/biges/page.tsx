"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
    Shield, 
    Video, 
    Cpu, 
    ArrowRight, 
    Fingerprint, 
    Eye,
    Bell,
    Cloud
} from 'lucide-react';
import styles from './Biges.module.css';

export default function BigesPage() {
    const [content, setContent] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/api/content')
            .then(res => res.json())
            .then(data => {
                setContent(data.partners?.biges || {});
                setLoading(false);
            });
    }, []);

    if (loading) return <div className={styles.loading}>Sistem Hazırlanıyor...</div>;

    return (
        <div className={styles.bigesPage}>
            {/* ── IMMERSIVE HERO (Slide DOWN) ── */}
            <section className={styles.hero}>
                <div className={styles.container}>
                    <motion.div 
                        className={styles.heroContent}
                        initial={{ opacity: 0, y: -50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut" }}
                    >
                        <span className={styles.badge}>{content.badge}</span>
                        <h1 className={styles.title}>
                            {content.title?.split(' ').slice(0, 2).join(' ')} <br />
                            <span className={styles.accent}>{content.title?.split(' ').slice(2).join(' ')}</span>
                        </h1>
                        <p className={styles.description}>{content.desc}</p>
                        
                        <div className={styles.heroStats}>
                            <div className={styles.statItem}>
                                <span className={styles.statVal}>Biges 365</span>
                                <span className={styles.statLabel}>Bulut Altyapı</span>
                            </div>
                            <div className={styles.statItem}>
                                <span className={styles.statVal}>Hybrone</span>
                                <span className={styles.statLabel}>Akıllı Entegrasyon</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ── SOLUTIONS BENTO GRID (Slide UP Cards) ── */}
            <section className={styles.solutionsArea}>
                <div className={styles.container}>
                    <div className={styles.gridHeader}>
                        <motion.h3 
                            initial={{ opacity: 0, y: 30 }} 
                            whileInView={{ opacity: 1, y: 0 }} 
                            viewport={{ once: true }}
                        >
                            Bütünleşik Güvenlik Teknolojileri
                        </motion.h3>
                        <p>Biges gücüyle her alanda üstün koruma çözümleri sunuyoruz.</p>
                    </div>

                    <div className={styles.bentoGrid}>
                        {content.solutions?.map((s: any, i: number) => (
                            <motion.div 
                                key={i}
                                className={styles.bentoItem}
                                initial={{ opacity: 0, y: 60 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.8 }}
                            >
                                <div className={styles.cardIcon}>
                                    {i === 0 ? <Cloud size={30} /> : i === 1 ? <Video size={30} /> : <Bell size={30} />}
                                </div>
                                <h4>{s.title}</h4>
                                <p>{s.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── SECURITY ANALYSIS (Slide IN) ── */}
            <section className={styles.securityArea}>
                <div className={styles.container}>
                    <div className={styles.securityGrid}>
                        <motion.div 
                            className={styles.securityText}
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h3>Kusursuz Analizler ve Takip</h3>
                            <p>Yapay zeka algoritmaları ile donatılmış yeni nesil güvenlik altyapıları ile Kütahya'nın en güvenli sistemlerini kuruyoruz.</p>
                            
                            <ul className={styles.featureList}>
                                {content.security?.map((feat: any, i: number) => (
                                    <motion.li 
                                        key={i}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.1 }}
                                    >
                                        <div className={styles.checkIcon}>
                                            {i === 0 ? <Eye size={20} /> : i === 1 ? <Cpu size={20} /> : <Fingerprint size={20} />}
                                        </div>
                                        <div>
                                            <strong>{feat.title}</strong>
                                            <p>{feat.desc}</p>
                                        </div>
                                    </motion.li>
                                ))}
                            </ul>
                        </motion.div>
                        <motion.div 
                            className={styles.securityVisual}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                        >
                            <div className={styles.visualBox}>
                                <div className={styles.scanLine} />
                                <Shield size={180} color="#3b82f6" opacity={0.1} />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ── ULTIMATE CTA (Slide UP) ── */}
            <section className={styles.ctaBottom}>
                <div className={styles.container}>
                    <motion.div 
                        className={styles.ctaBox}
                        initial={{ opacity: 0, y: 60 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2>Eviniz ve İş Yeriniz İçin En İyisi</h2>
                        <p>Size özel güvenlik projesi için bugün bizimle iletişime geçin.</p>
                        <Link href="/iletisim" className={styles.primaryBtn}>
                            Ücretsiz Keşif Başlat <ArrowRight size={20} />
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
