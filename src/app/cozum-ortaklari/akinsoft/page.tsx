"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
    CheckCircle2, 
    TrendingUp, 
    Users, 
    Target, 
    Star, 
    ShieldCheck, 
    Globe,
    Monitor,
    Database,
    Phone,
    ArrowRight
} from 'lucide-react';
import styles from './Akinsoft.module.css';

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

const solutions = [
    { title: "WOLVOX ERP", desc: "Üretimden finansa, İnsan kaynaklarından pazarlamaya kadar tüm iş süreçlerinizi tek merkezden yönetin.", icon: <Database size={30} /> },
    { title: "Sektörel Yazılımlar", desc: "Restoran, Hızlı Satış, Market ve E-Ticaret gibi 30'dan fazla sektöre özel entegre çözümler.", icon: <Monitor size={30} /> },
    { title: "Web Çözümleri", desc: "Kurumsal web siteleri ve B2B/B2C entegrasyonları ile işinizi dünyaya açın.", icon: <Globe size={30} /> },
];

const visions = [
    { year: "2000", task: "Ülkemizde yazılım bilincini yaymak ve bayilik ağını kurmak." },
    { year: "2005", task: "İlk robotik Ar-Ge çalışmalarına başlamak." },
    { year: "2010", task: "Küresel pazara Wolvox ERP ile açılmak." },
    { year: "2015", task: "Yapay zeka ve insansı robot fabrikasını kurmak." },
    { year: "2023", task: "Yüksek teknoloji ile insanlık için devrimsel vizyonları hayata geçirmek." },
];

export default function AkinsoftPage() {
    return (
        <div className={styles.akinsoftPage}>
            {/* ── HERO SECTION ── */}
            <section className={styles.hero}>
                <div className={styles.container}>
                    <motion.div 
                        className={styles.heroContent}
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className={styles.badge}>Akınsoft Kütahya Bölge Bayi</span>
                        <h1 className={styles.title}>
                            “Türkiye’nin Vizyonu” <br />
                            <span>Biz AKINSOFT'uz</span>
                        </h1>
                        <p className={styles.description}>
                            Atasoy Teknoloji güvencesiyle, Türkiye'nin lider yazılım markası Akınsoft'un 
                            Kütahya Bölge Bayisi olarak her sektöre hitap eden yazılım çözümleri sunuyoruz.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* ── ABOUT SECTION ── */}
            <section className={styles.visionSection}>
                <div className={styles.container}>
                    <div className={styles.visionGrid}>
                        <motion.div 
                            className={styles.visionText}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-red-600">Vizyonumuzdan Asla Taviz Vermedik</h2>
                            <p>
                                Kurulduğumuz günden bu yana profesyonel iş anlayışımız, genç ve dinamik kadromuz, 
                                insanlığa verdiğimiz değer, hedeflerimiz ve dünya çapında yaptığımız çalışmalarla 
                                birçok platformda zirvede yer almayı başardık.
                            </p>
                            <p>
                                Biz AKINSOFT olarak kurulduğumuz gün 28 yıllık vizyonlarımızı belirledik. 
                                2000, 2005, 2010 ve 2015 vizyonlarını başarıyla tamamlayan firmamız, 
                                2023 vizyonunu hayata geçirmek için de çalışmalarına hız verdi.
                            </p>
                        </motion.div>

                        <motion.div 
                            className={styles.highlightBox}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                        >
                            "Başarısını AKINSOFT yazılımları ile arttıracak olan müşterilerimizin memnuniyetini her zaman ön planda tutuyoruz."
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ── VISION TIMELINE ── */}
            <section className="bg-slate-50 py-24">
                <div className={styles.container}>
                    <div className="text-center mb-16">
                        <h3 className="text-4xl font-black mb-4">Vizyon Yolculuğumuz</h3>
                        <p className="text-slate-500 max-w-2xl mx-auto">28 yıllık hedeflerimizden sapmadan, adım adım yüksek teknolojiye.</p>
                    </div>
                    
                    <div className="grid md:grid-cols-5 gap-6">
                        {visions.map((v, i) => (
                            <motion.div 
                                key={v.year}
                                className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-100 hover:border-red-200 transition-all"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <span className="text-4xl font-black text-red-600/20 block mb-4">{v.year}</span>
                                <p className="text-sm font-bold text-slate-600 leading-relaxed">{v.task}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── SOLUTIONS SECTION ── */}
            <section className={styles.solutionsSection}>
                <div className={styles.container}>
                    <div className={styles.sectionHeader}>
                        <h3>Her Sektöre Hitap Eden Yazılımlar</h3>
                        <p className="text-slate-500">İşletmenizin büyüklüğü ne olursa olsun, ihtiyacınıza özel bir Akınsoft çözümü mevcuttur.</p>
                    </div>

                    <motion.div 
                        className={styles.solutionGrid}
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                    >
                        {solutions.map((item, idx) => (
                            <motion.div 
                                key={idx} 
                                className={styles.solutionCard}
                                variants={itemVariants}
                            >
                                <div className="text-red-600 mb-6">{item.icon}</div>
                                <h4>{item.title}</h4>
                                <p>{item.desc}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* ── BOTTOM CTA ── */}
            <section className="py-24">
                <div className={styles.container}>
                    <div className="bg-slate-900 rounded-[56px] p-20 text-center relative overflow-hidden group">
                        <div className="absolute inset-0 bg-red-600/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                        <h2 className="text-4xl md:text-5xl font-black text-white mb-8">
                            İşletmenizi Akınsoft ile <br /> Bir Geleceğe Taşıyalım
                        </h2>
                        <div className="flex flex-wrap justify-center gap-6">
                            <Link href="/iletisim" className="bg-red-600 text-white px-12 py-5 rounded-full font-black text-lg hover:bg-red-700 transition-all shadow-xl hover:scale-105 inline-flex items-center gap-3">
                                Ücretsiz Demo Talebi <ArrowRight size={22} />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
