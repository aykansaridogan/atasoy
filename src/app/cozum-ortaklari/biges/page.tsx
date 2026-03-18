"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
    ShieldCheck, 
    Video, 
    Lock, 
    Network, 
    Microchip, 
    Activity, 
    CheckCircle2,
    ArrowRight
} from 'lucide-react';
import styles from '../Partner.module.css';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.2
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
        opacity: 1, 
        y: 0, 
        transition: { duration: 0.8, ease: [0.23, 1, 0.32, 1] as any } 
    }
};

const features = [
    { title: "IP Kamera Sistemleri", desc: "En gelişmiş görüntüleme teknolojileri ile 7/24 kesintisiz güvenlik.", icon: <Video size={30} /> },
    { title: "Geçiş Kontrol", desc: "Yüz tanıma, parmak izi ve kartlı geçiş sistemleri ile tam denetim.", icon: <Lock size={30} /> },
    { title: "Akıllı Şehir Çözümleri", desc: "Şehirlerin güvenliği ve verimliliği için yeni nesil IoT altyapıları.", icon: <Network size={30} /> },
];

export default function BigesPage() {
    return (
        <div className={styles.partnerPage}>
            {/* ── HERO ── */}
            <section className={styles.hero}>
                <div className={styles.container}>
                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className={styles.badge} style={{ color: '#0ea5e9', background: 'rgba(14, 165, 233, 0.08)' }}>Biges Proje Ortağı</span>
                        <h1 className={styles.title}>
                            Geleceğin Güvenlik <br /><span>Teknolojileri</span>
                        </h1>
                        <p className={styles.desc}>
                            Atasoy Teknoloji ve Biges iş birliği ile işletmeniz ve şehriniz için 
                            uçtan uca profesyonel güvenlik ve zayıf akım çözümleri sunuyoruz.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* ── CONTENT ── */}
            <section className={styles.container}>
                <div className={styles.contentGrid}>
                    <motion.div 
                        className={styles.imageBox}
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        style={{ borderLeft: '6px solid #0ea5e9' }}
                    >
                        <ShieldCheck size={120} className="text-sky-500 opacity-20" />
                    </motion.div>

                    <motion.div 
                        className={styles.textBlock}
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2>Profesyonel Güvence</h2>
                        <p>
                            30 yılı aşkın tecrübesiyle güvenlik sektörünün lideri olan Biges'in proje ortağı olarak, 
                            donanımdan yazılıma kadar her bileşeni titizlikle planlıyoruz.
                        </p>
                        <ul className="flex flex-col gap-4 mt-8">
                            <li className="flex items-center gap-3 font-bold text-slate-700">
                                <CheckCircle2 className="text-sky-500" size={20} /> Entegre Zayıf Akım Sistemleri
                            </li>
                            <li className="flex items-center gap-3 font-bold text-slate-700">
                                <CheckCircle2 className="text-sky-500" size={20} /> Proje Bazlı Özel Mühendislik
                            </li>
                            <li className="flex items-center gap-3 font-bold text-slate-700">
                                <CheckCircle2 className="text-sky-500" size={20} /> Uzman Teknik Destek Ağı
                            </li>
                        </ul>
                    </motion.div>
                </div>
            </section>

            {/* ── FEATURES ── */}
            <section className={styles.container}>
                <motion.div 
                    className={styles.featureGrid}
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                >
                    {features.map((f, i) => (
                        <motion.div 
                            key={i} 
                            className={styles.featureCard}
                            variants={itemVariants}
                            whileHover={{ y: -10, borderColor: '#0ea5e9' }}
                        >
                            <div className={styles.icon} style={{ color: '#0ea5e9' }}>{f.icon}</div>
                            <h4>{f.title}</h4>
                            <p>{f.desc}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </section>

            {/* ── CTA ── */}
            <section className={styles.container}>
                <motion.div 
                    className={styles.cta} 
                    style={{ background: '#0ea5e9' }}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                >
                    <h3 className="text-white">Projeniz İçin Teklif Alın</h3>
                    <p className="text-sky-100 mb-8 max-w-xl mx-auto font-medium">Biges teknolojileriyle donatılmış pürüzsüz bir altyapı için uzmanımızla görüşün.</p>
                    <Link href="/iletisim" className={styles.btn} style={{ color: '#0ea5e9' }}>
                        Ücretsiz Keşif Talebi
                    </Link>
                </motion.div>
            </section>
        </div>
    );
}
