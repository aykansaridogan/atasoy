"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
    Database, 
    Monitor, 
    Globe, 
    ArrowRight,
    Rocket,
    Settings,
    Layout
} from 'lucide-react';
import styles from './Akinsoft.module.css';

export default function AkinsoftPage() {
    const [content, setContent] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/api/content')
            .then(res => res.json())
            .then(data => {
                setContent(data.partners?.akinsoft || {});
                setLoading(false);
            });
    }, []);

    if (loading) return <div className={styles.loading}>Sistem Hazırlanıyor...</div>;

    const visions = content.visions || [];
    const solutions = content.solutions || [];

    return (
        <div className={styles.akinsoftPage}>
            {/* ── MINIMALIST HERO (Slide DOWN) ── */}
            <section className={styles.hero}>
                <div className={styles.container}>
                    <motion.div 
                        initial={{ opacity: 0, y: -40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut" }}
                    >
                        <span className={styles.badge}>{content.badge || "AKINSOFT BÖLGE BAYİ"}</span>
                        <h1 className={styles.title}>
                            {content.title?.split('“').pop()?.split('”')[0] || "Türkiye'nin Vizyonu"} <br />
                            <span className={styles.accent}>Biz AKINSOFT'uz</span>
                        </h1>
                        <p className={styles.description}>{content.desc}</p>
                        
                        <div className={styles.heroStats}>
                            <div className={styles.statItem}>
                                <span className={styles.statVal}>30+</span>
                                <span className={styles.statLabel}>Sektör</span>
                            </div>
                            <div className={styles.statItem}>
                                <span className={styles.statVal}>120K+</span>
                                <span className={styles.statLabel}>Kullanıcı</span>
                            </div>
                            <div className={styles.statItem}>
                                <span className={styles.statVal}>28 Yıl</span>
                                <span className={styles.statLabel}>Tecrübe</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ── MINIMALIST VERTICAL JOURNEY (Alternating Slide UP/DOWN) ── */}
            <section className={styles.journeySection}>
                <div className={styles.container}>
                    <div className={styles.sectionHeader}>
                        <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>Vizyon Yolculuğumuz</motion.h2>
                        <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>28 yıllık sarsılmaz hedefler ve teknolojik gelişim serüveni.</motion.p>
                    </div>

                    <div className={styles.visionTimeline}>
                        {visions.map((v: any, i: number) => (
                            <motion.div 
                                key={i}
                                className={styles.timelineItem}
                                initial={{ opacity: 0, y: i % 2 === 0 ? 50 : -50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.3 }}
                                transition={{ duration: 0.8, ease: "easeOut", delay: i * 0.1 }}
                            >
                                <div className={styles.yearSide}>{v.year}</div>
                                <div className={styles.lineSide}>
                                    <div className={styles.dot} />
                                </div>
                                <div className={styles.contentSide}>
                                    <p>{v.task}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CLEAN SOLUTIONS GRID (Slide UP Cards) ── */}
            <section className={styles.solutionsSection}>
                <div className={styles.container}>
                    <div className={styles.sectionHeader}>
                        <motion.h2 initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>Yazılım Çözümlerimiz</motion.h2>
                        <p>İşletmenizi modern teknolojiyle dijital dünyaya entegre ediyoruz.</p>
                    </div>

                    <div className={styles.solutionsGrid}>
                        {solutions.map((s: any, i: number) => (
                            <motion.div 
                                key={i}
                                className={styles.solutionCard}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.6 }}
                            >
                                <div className={styles.cardIcon}>
                                    {i === 0 ? <Settings size={22} /> : i === 1 ? <Layout size={22} /> : <Globe size={22} />}
                                </div>
                                <h3>{s.title}</h3>
                                <p>{s.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── SIMPLE CTA (Slide UP Box) ── */}
            <section className={styles.container}>
                <motion.div 
                    className={styles.ctaBox}
                    initial={{ opacity: 0, y: 60 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2>Geleceği Birlikte Programlayalım</h2>
                    <p>Akınsoft ve Atasoy Teknoloji iş birliğiyle işletmenizi bugün yarınlara taşıyın.</p>
                    <Link href="/iletisim" className={styles.primaryBtn}>
                        Demo Talebi Oluştur <ArrowRight size={20} />
                    </Link>
                </motion.div>
            </section>
        </div>
    );
}
