"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
    Phone, 
    MessageSquare, 
    Share2, 
    Network, 
    Cpu, 
    Headphones, 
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
    { title: "IP ve Bulut Santral", desc: "Coğrafi sınırlardan bağımsız, her yerden yönetilebilen sesli iletişim altyapıları.", icon: <Network size={30} /> },
    { title: "Çağrı Merkezi", desc: "Müşteri memnuniyetini en üst düzeye çıkaran özelleşmiş çağrı merkezi yazılımları.", icon: <Headphones size={30} /> },
    { title: "Görüntülü İletişim", desc: "Yeni nesil toplantı ve video konferans çözümleriyle takım çalışmasını güçlendirin.", icon: <MessageSquare size={30} /> },
];

export default function KarelPage() {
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
                        <span className={styles.badge} style={{ color: '#015198', background: 'rgba(1, 81, 152, 0.08)' }}>Karel Yetkili Çözüm Ortağı</span>
                        <h1 className={styles.title}>
                            Geleceğin İletişim <br /><span>Deneyimi</span>
                        </h1>
                        <p className={styles.desc}>
                            Atasoy Teknoloji ve Karel birlikteliği ile kurumunuzun haberleşme altyapısını 
                            dünya standartlarında, kesintisiz ve akıllı teknolojilerle donatıyoruz.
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
                        style={{ borderLeft: '6px solid #015198' }}
                    >
                        <Phone size={120} className="text-primary opacity-20" />
                    </motion.div>

                    <motion.div 
                        className={styles.textBlock}
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2>Türkiye'nin İletişim Lideri</h2>
                        <p>
                            Türkiye pazarının lideri Karel'in uzman yetkili servisi olarak, 
                            iletişim ihtiyaçlarınızı analiz ediyor ve en verimli senaryoları tasarlıyoruz.
                        </p>
                        <ul className="flex flex-col gap-4 mt-8">
                            <li className="flex items-center gap-3 font-bold text-slate-700">
                                <CheckCircle2 className="text-primary" size={20} /> Kesintisiz Haberleşme Garantisi
                            </li>
                            <li className="flex items-center gap-3 font-bold text-slate-700">
                                <CheckCircle2 className="text-primary" size={20} /> Uzaktan ve Yerinde Teknik Destek
                            </li>
                            <li className="flex items-center gap-3 font-bold text-slate-700">
                                <CheckCircle2 className="text-primary" size={20} /> Özel IP ve PBX Entegrasyonları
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
                            whileHover={{ y: -10, borderColor: '#015198' }}
                        >
                            <div className={styles.icon}>{f.icon}</div>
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
                    style={{ background: '#015198' }}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                >
                    <h3 className="text-white">İletişiminizi Güçlendirelim</h3>
                    <p className="text-slate-100 mb-8 max-w-xl mx-auto font-medium">Santral altyapınızda yenilikçi bir dokunuş için ücretsiz danışmanlık hizmetimizden yararlanın.</p>
                    <Link href="/iletisim" className={styles.btn}>
                        Projemi Başlat
                    </Link>
                </motion.div>
            </section>
        </div>
    );
}
