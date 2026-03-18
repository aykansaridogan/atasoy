"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
    LayoutGrid, 
    ArrowRight, 
    Activity, 
    Users, 
    FileText, 
    Eye,
    Sparkles,
    ShieldCheck
} from 'lucide-react';
import styles from './Dashboard.module.css';
import Link from 'next/link';

export default function AdminDashboard() {
    const [stats, setStats] = useState({
        slides: 0,
        services: 0,
        news: 0,
        brands: 0
    });

    useEffect(() => {
        fetch('/api/content')
            .then(res => res.json())
            .then(data => {
                setStats({
                    slides: data.hero?.length || 0,
                    services: data.services?.length || 0,
                    news: data.news?.length || 0,
                    brands: data.brands?.length || 0
                });
            });
    }, []);

    const cards = [
        { name: 'Hero Slides', count: stats.slides, icon: <LayoutGrid />, color: '#015198', href: '/admin/hero' },
        { name: 'Hizmetler', count: stats.services, icon: <Activity />, color: '#3b82f6', href: '/admin/services' },
        { name: 'Haberler', count: stats.news, icon: <FileText />, color: '#6366f1', href: '/admin/news' },
        { name: 'Markalar', count: stats.brands, icon: <Sparkles />, color: '#8b5cf6', href: '/admin/brands' },
    ];

    return (
        <div className={styles.container}>
            <motion.div 
                className={styles.welcome}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <div className={styles.welcomeText}>
                    <h1>Hoş Geldin, Admin 👋</h1>
                    <p>Atasoy Teknoloji web sitesinin içeriklerini buradan kolayca yönetebilirsin.</p>
                </div>
                <div className={styles.liveBadge}>
                    <div className={styles.dot} />
                    Sistem Yayında
                </div>
            </motion.div>

            <div className={styles.statsGrid}>
                {cards.map((card, idx) => (
                    <motion.div 
                        key={card.name}
                        className={styles.statCard}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                    >
                        <div className={styles.cardHeader}>
                            <div className={styles.iconBox} style={{ backgroundColor: `${card.color}15`, color: card.color }}>
                                {card.icon}
                            </div>
                            <span className={styles.count}>{card.count}</span>
                        </div>
                        <h3>{card.name}</h3>
                        <Link href={card.href} className={styles.cardLink}>
                            <span>Yönet</span>
                            <ArrowRight size={16} />
                        </Link>
                    </motion.div>
                ))}
            </div>

            <div className={styles.recentActivity}>
                <div className={styles.header}>
                    <h2>Site Durumu</h2>
                    <Link href="/admin/settings" className={styles.settingsLink}>Düzenle</Link>
                </div>
                <div className={styles.activityList}>
                    <div className={styles.activityItem}>
                        <div className={styles.activityIcon}><ShieldCheck size={18} /></div>
                        <div className={styles.activityInfo}>
                            <h4>SSL Sertifikası Aktif</h4>
                            <p>Web siteniz HTTPS ile korunuyor.</p>
                        </div>
                    </div>
                    <div className={styles.activityItem}>
                        <div className={styles.activityIcon}><Eye size={18} /></div>
                        <div className={styles.activityInfo}>
                            <h4>Performans Optimize Edildi</h4>
                            <p>Tüm görseller ve scriptler Next.js 16 standartlarında çalışıyor.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
