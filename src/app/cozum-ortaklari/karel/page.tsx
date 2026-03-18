"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import {
    Phone,
    Wifi,
    Headset,
    Smartphone,
    CheckCircle,
    ArrowRight,
    Search,
    Wrench
} from 'lucide-react';
import styles from './Karel.module.css';

export default function KarelPage() {
    const [content, setContent] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/api/content')
            .then(res => res.json())
            .then(data => {
                setContent(data.partners?.karel || {});
                setLoading(false);
            });
    }, []);

    if (loading) return <div className={styles.loading}>Sistem Hazırlanıyor...</div>;

    return (
        <div className={styles.karelPage}>
            {/* ── HERO SECTION ── */}
            <section className={styles.hero}>
                <div className={styles.heroGlow} />
                <div className={styles.container}>
                    <motion.div
                        className={styles.heroContent}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <span className={styles.badge}>{content.badge}</span>
                        <h1 className={styles.title}>
                            {content.title?.split(' ').slice(0, 2).join(' ')} <br />
                            <span className={styles.accent}>{content.title?.split(' ').slice(2).join(' ')}</span>
                        </h1>
                        <p className={styles.description}>{content.desc}</p>

                        <div className={styles.heroCta}>
                            <Link href="/iletisim" className={styles.primaryBtn}>
                                Teklif Alın <ArrowRight size={20} />
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ── SOLUTIONS GRID ── */}
            <section className={styles.solutionsArea}>
                <div className={styles.container}>
                    <div className={styles.gridHeader}>
                        <h3>Yeni Nesil İletişim Çözümleri</h3>
                        <p>Karel'in %100 yerli teknolojisiyle şirketinizi geleceğe hazırlayın.</p>
                    </div>

                    <div className={styles.solutionsGrid}>
                        {content.solutions?.map((s: any, i: number) => (
                            <motion.div
                                key={i}
                                className={styles.solutionCard}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                            >
                                <div className={styles.cardIcon}>
                                    {i === 0 ? <Wifi size={24} /> : i === 1 ? <Phone size={24} /> : i === 2 ? <Headset size={24} /> : <Smartphone size={24} />}
                                </div>
                                <h4>{s.title}</h4>
                                <p>{s.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── SERVICES SECTION ── */}
            <section className={styles.servicesArea}>
                <div className={styles.container}>
                    <div className={styles.servicesGrid}>
                        <div className={styles.servicesText}>
                            <h3>Yetkili Servis Güvencesi</h3>
                            <p>Karel santral sistemleriniz için uzman ekibimizle profesyonel teknik servis ve danışmanlık hizmeti sunuyoruz.</p>

                            <div className={styles.serviceCards}>
                                {content.services?.map((svc: any, i: number) => (
                                    <motion.div
                                        key={i}
                                        className={styles.miniServiceCard}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.1 }}
                                    >
                                        <div className={styles.svcIcon}>
                                            {i === 0 ? <Wrench size={20} /> : i === 1 ? <Search size={20} /> : <CheckCircle size={20} />}
                                        </div>
                                        <div>
                                            <strong>{svc.title}</strong>
                                            <p>{svc.desc}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                        <div className={styles.servicesVisual}>
                            <div className={styles.phoneVisual}>
                                <Phone size={150} />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── BOTTOM BANNER ── */}
            <section className={styles.contactBanner}>
                <div className={styles.container}>
                    <div className={styles.bannerInner}>
                        <h2>Kurumsal İletişim Altyapınız Emin Ellerde</h2>
                        <Link href="/iletisim" className={styles.whiteBtn}>
                            Destek Alın <ArrowRight size={20} />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
