"use client";

import React, { useRef, useState, useMemo, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { 
    Hotel, 
    Hospital, 
    School, 
    MapPin, 
    GraduationCap,
    Briefcase,
    Building,
    CheckCircle2,
    LayoutGrid,
    ArrowRight
} from 'lucide-react';
import styles from './Referanslar.module.css';

// Animation Variants
const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.1
        }
    }
};

const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.92 },
    visible: { 
        opacity: 1, 
        y: 0, 
        scale: 1,
        transition: {
            duration: 0.8,
            ease: [0.23, 1, 0.32, 1] as any // Fix for TS Easing Type
        }
    }
};

// Mouse Tracking Card Component
const ReferenceCard = ({ refData }: { refData: any }) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["5deg", "-5deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-5deg", "7deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;

        x.set(xPct);
        y.set(yPct);

        cardRef.current.style.setProperty("--x", `${mouseX}px`);
        cardRef.current.style.setProperty("--y", `${mouseY}px`);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            layout
            variants={cardVariants}
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className={styles.referenceCard}
        >
            <div className={styles.spotlight} />
            <div className={styles.sticker}>{refData.sticker}</div>
            
            <div className={styles.cardImageWrapper}>
                <img 
                    src={refData.image} 
                    alt={refData.title} 
                    className={styles.cardImage}
                />
                <div className={styles.imageOverlay} />
            </div>
            
            <div className={styles.cardContent}>
                <div className={styles.iconBox}>
                    {refData.icon}
                </div>

                <div className={styles.location}>
                    <MapPin size={12} /> {refData.location}
                </div>
                
                <h3 className={styles.cardTitle}>{refData.title}</h3>
                
                <p className={styles.cardDesc}>{refData.desc}</p>
                
                <div className={styles.tagList}>
                    {refData.tags.map((tag: string, idx: number) => (
                        <span key={idx} className={styles.tag}>
                            <CheckCircle2 size={10} style={{ marginRight: 4 }} />
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};

export default function ReferanslarPage() {
    const [dynamicRefs, setDynamicRefs] = useState<any[]>([]);
    const [categories, setCategories] = useState<any[]>([
        { id: 'all', label: 'TÜMÜ', icon: <LayoutGrid size={16} /> }
    ]);
    const [activeTab, setActiveTab] = useState('all');

    useEffect(() => {
        fetch('/api/content')
            .then(res => res.json())
            .then(data => {
                // Fetch Categories
                if (data.referenceCategories) {
                    const mappedCats = data.referenceCategories.map((c: any) => {
                        let icon = <Building size={16} />;
                        if (c.id === 'otel') icon = <Hotel size={16} />;
                        else if (c.id === 'saglik') icon = <Hospital size={16} />;
                        else if (c.id === 'egitim') icon = <School size={16} />;
                        else if (c.id === 'kamu') icon = <Building size={16} />;
                        return { ...c, icon };
                    });
                    setCategories([
                        { id: 'all', label: 'TÜMÜ', icon: <LayoutGrid size={16} /> },
                        ...mappedCats
                    ]);
                }

                // Fetch References
                if (data.references) {
                    const mapped = data.references.map((ref: any) => {
                        let icon = <Building size={28} />;
                        let accent = "#015198";
                        
                        if (ref.category === 'otel') icon = <Hotel size={28} />;
                        else if (ref.category === 'saglik') { icon = <Hospital size={28} />; accent = "#10b981"; }
                        else if (ref.category === 'egitim') { icon = <School size={28} />; accent = "#eab308"; }
                        else if (ref.category === 'kamu') {
                            if (ref.title.includes("İŞKUR")) icon = <Briefcase size={28} />;
                            else if (ref.title.includes("Milli Eğitim")) icon = <GraduationCap size={28} />;
                        }

                        return { ...ref, icon, accent };
                    });
                    setDynamicRefs(mapped);
                }
            });
    }, []);

    const filteredRefs = useMemo(() => {
        if (activeTab === 'all') return dynamicRefs;
        return dynamicRefs.filter(item => item.category === activeTab);
    }, [activeTab, dynamicRefs]);

    return (
        <div className={styles.referanslarPage} style={{ perspective: "2000px" }}>
            {/* ── HERO SECTION ── */}
            <section className={styles.hero}>
                <div className={styles.heroInner}>
                    <motion.div 
                        className={styles.heroBadge}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                    >
                        Birlikte Büyüyoruz
                    </motion.div>
                    <motion.h1 
                        className={styles.heroTitle}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        Atasoy Teknoloji <br /><span>Referanslarımız</span>
                    </motion.h1>
                    <motion.p 
                        className={styles.heroDesc}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                    >
                        Kütahya'nın en köklü kurumlarından modern işletmelerine kadar pek çok noktada güven ve teknoloji inşa ediyoruz.
                    </motion.p>
                </div>
            </section>

            {/* ── FILTER TABS ── */}
            <div className={styles.container}>
                <div className={styles.filterMenu} style={{ marginBottom: "60px" }}>
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => setActiveTab(cat.id)}
                            className={`${styles.filterBtn} ${activeTab === cat.id ? styles.activeTab : ''}`}
                        >
                            {cat.icon}
                            {cat.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* ── GRID SECTION ── */}
            <section className={styles.container}>
                <motion.div 
                    layout 
                    className={styles.referencesGrid}
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, amount: 0.1 }}
                >
                    <AnimatePresence mode="popLayout">
                        {filteredRefs.map((ref) => (
                            <ReferenceCard key={ref.id} refData={ref} />
                        ))}
                    </AnimatePresence>
                </motion.div>
            </section>

            {/* ── BOTTOM ELITE CTA ── */}
            <section className={styles.ctaWrapper}>
                <div className={styles.container}>
                    <motion.div 
                        className={styles.ctaBox}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className={styles.ctaContent}>
                            <h2 className={styles.ctaTitle}>
                                Referanslarımız Arasına <br /> Siz de Katılın
                            </h2>
                            <Link href="/iletisim" className={styles.ctaBtn}>
                                <span>Hemen Başvurun</span>
                                <ArrowRight size={28} />
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
