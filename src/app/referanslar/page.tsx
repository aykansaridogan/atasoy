"use client";

import React, { useRef, useState, useMemo } from 'react';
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

const categories = [
    { id: 'all', label: 'TÜMÜ', icon: <LayoutGrid size={16} /> },
    { id: 'kamu', label: 'KAMU KURUMLARI', icon: <Building size={16} /> },
    { id: 'otel', label: 'OTEL & TURİZM', icon: <Hotel size={16} /> },
    { id: 'saglik', label: 'SAĞLIK', icon: <Hospital size={16} /> },
    { id: 'egitim', label: 'EĞİTİM', icon: <GraduationCap size={16} /> },
];

const referanslar = [
    {
        id: 1,
        category: 'otel',
        title: "Gülümser Hatun Termal Otel",
        image: "https://www.gulumserhatun.com/img/content/517353534e.jpg?fit=crop&s=4ff09ab2eb7e57c8a0990bbabd6384fb",
        location: "Kütahya Merkez",
        icon: <Hotel size={28} />,
        accent: "#015198",
        desc: "86 dönüm arazi üzerine kurulu dev tesisin tüm teknolojik altyapısı, PTS'den çağrı merkezine kadar anahtar teslim tarafımızca tamamlanmıştır.",
        tags: ["PTS", "Network", "Santral"],
        sticker: "PREMIUM PROJE"
    },
    {
        id: 2,
        category: 'saglik',
        title: "Özel Kütahya Hastanesi",
        image: "https://www.tutap.com.tr/upload/tanitimlar/1345121312325a.jpg",
        location: "Kütahya Merkez",
        icon: <Hospital size={28} />,
        accent: "#10b981",
        desc: "Akıllı hastane konseptiyle tüm iletişim altyapısı ve Eskişehir ofisi ile entegre IP santral çözümleri kurulmuştur.",
        tags: ["IP Santral", "Çağrı Merkezi"],
        sticker: "SAĞLIK SEKTÖRÜ"
    },
    {
        id: 3,
        category: 'kamu',
        title: "Milli Eğitim Müdürlüğü",
        image: "https://kutahya.meb.gov.tr/meb_iys_dosyalar/2018_07/02104429_IMG_5039.jpg",
        location: "Kütahya Merkez",
        icon: <GraduationCap size={28} />,
        accent: "#f43f5e",
        desc: "Yeni hizmet binası telefon santral sistemi Karel markasıyla modern iletişim standartlarında kurulmuştur.",
        tags: ["Karel Santral", "Ofis İletişim"],
        sticker: "KAMU ÇÖZÜMÜ"
    },
    {
        id: 4,
        category: 'kamu',
        title: "İş Kurumu (İŞKUR)",
        image: "https://kutahyaeksprescom.teimg.com/crop/1280x720/kutahyaekspres-com/wp/uploads/2023/10/kutahya-is-kur.jpg",
        location: "Kütahya / Merkez",
        icon: <Briefcase size={28} />,
        accent: "#4f46e5",
        desc: "Kiosklardan yangın sistemlerine, toplantı salonu seslendirmesinden network altyapısına kadar tüm donanım sağlanmıştır.",
        tags: ["Network", "Seslendirme", "Güvenlik"],
        sticker: "KURUMSAL"
    },
    {
        id: 5,
        category: 'kamu',
        title: "Tavşanlı Belediyesi",
        image: "https://kutahyaeksprescom.teimg.com/crop/1280x720/kutahyaekspres-com/wp/uploads/2023/08/tavsanli-belediyesi.jpg",
        location: "Tavşanlı",
        icon: <Building size={28} />,
        accent: "#015198",
        desc: "Belediye hizmet binası yangın santrali ve gelişmiş geçiş kontrol sistemleri projeleri anahtar teslim yapılmıştır.",
        tags: ["Yangın Sistemi", "Geçiş Kontrol"],
        sticker: "YEREL YÖNETİM"
    },
    {
        id: 6,
        category: 'egitim',
        title: "Özel İsabet Okulları",
        image: "https://tavsiyemiz.com/uploads/service-cover/ozel-kutahya-isabet-okullari-1828390739041528.webp",
        location: "Kütahya Çamlıca",
        icon: <School size={28} />,
        accent: "#eab308",
        desc: "Okul binası güvenlik altyapısı ve çok amaçlı salon teknolojik donanımları uzman kadromuzca yapılmıştır.",
        tags: ["Güvenlik", "Salon Donanım"],
        sticker: "EĞİTİM DESTEK"
    }
];

export default function ReferanslarPage() {
    const [activeTab, setActiveTab] = useState('all');

    const filteredRefs = useMemo(() => {
        if (activeTab === 'all') return referanslar;
        return referanslar.filter(item => item.category === activeTab);
    }, [activeTab]);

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
