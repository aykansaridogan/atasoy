"use client";

import React, { useMemo, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
    PhoneCall,
    Video,
    Flame,
    ShieldCheck,
    Cpu,
    Tv,
    Zap,
    Boxes,
    UserRound,
    ChevronRight,
    Activity,
    Bell,
    Lock,
    Radio,
    Monitor,
    ArrowRight,
    Search,
    FileText,
    Settings,
    Hammer,
    Headphones,
    MonitorIcon,
    ArrowUpRight,
    MousePointer2,
    Fingerprint,
    Scan,
    Antenna
} from 'lucide-react';
import styles from './Services.module.css';

// Global Background Cable Animation
const GlobalCableBackground = () => (
    <div className={styles.globalCableBackground}>
        <svg width="100%" height="100%" preserveAspectRatio="none">
            {/* Dikey Hatlar (Vertical) */}
            {[15, 50, 85].map((pos) => (
                <React.Fragment key={`v-${pos}`}>
                    <line
                        x1={`${pos}%`} y1="0" x2={`${pos}%`} y2="100%"
                        stroke="rgba(var(--primary-rgb), 0.03)" strokeWidth="1"
                    />
                    <motion.line
                        x1={`${pos}%`} y1="0" x2={`${pos}%`} y2="100%"
                        stroke="var(--primary-light)" strokeWidth="1" opacity="0.8"
                        strokeDasharray="40 200"
                        animate={{ strokeDashoffset: [0, -1000] }}
                        transition={{ repeat: Infinity, duration: 25, delay: pos * 0.1, ease: "linear" }}
                    />
                </React.Fragment>
            ))}

            {/* Yatay Hatlar (Horizontal) */}
            {[600, 1400, 2200, 3200, 4200, 5200, 6200].map((pos) => (
                <React.Fragment key={`h-${pos}`}>
                    <line
                        x1="0" y1={pos} x2="100%" y2={pos}
                        stroke="rgba(var(--primary-rgb), 0.15)" strokeWidth="1"
                    />
                    <motion.line
                        x1="0" y1={pos} x2="100%" y2={pos}
                        stroke="var(--primary-light)" strokeWidth="1" opacity="0.8"
                        strokeDasharray="40 200"
                        animate={{ strokeDashoffset: [0, 1000] }}
                        transition={{ repeat: Infinity, duration: 30, delay: pos * 0.001, ease: "linear" }}
                    />
                </React.Fragment>
            ))}

            {/* Kesişim Noktaları (Nodes) */}
            {[15, 50, 85].map(v => [600, 1400, 2200, 3200, 4200, 5200, 6200].map(h => (
                <motion.circle
                    key={`${v}-${h}`}
                    cx={`${v}%`} cy={h} r="2"
                    fill="var(--primary)"
                    initial={{ opacity: 0.3, scale: 0.5 }}
                    animate={{ opacity: [0.3, 0.7, 0.3], scale: [0.5, 1.2, 0.5] }}
                    transition={{ repeat: Infinity, duration: 4, delay: (v + h) * 0.001 }}
                />
            )))}
        </svg>
    </div>
);

// Optimized Component for Service Animations
const ServiceAnimation = React.memo(({ type, mouseX, mouseY, isHovered }: {
    type: number,
    mouseX: any,
    mouseY: any,
    isHovered: boolean
}) => {
    const moveX = useTransform(mouseX, [0, 1], [-25, 25]);
    const moveY = useTransform(mouseY, [0, 1], [-25, 25]);
    const springX = useSpring(moveX, { stiffness: 150, damping: 15 });
    const springY = useSpring(moveY, { stiffness: 150, damping: 15 });

    // Case 2: Security Scanner transforms
    const scannerX = useTransform(mouseX, [0, 1], [-20, 120]);
    const scannerY = useTransform(mouseY, [0, 1], [-20, 120]);
    const irisX = useTransform(mouseX, [0, 1], [-10, 10]);
    const irisY = useTransform(mouseY, [0, 1], [-6, 6]);

    // Case 4: Access Card transforms
    const cardX = useTransform(mouseX, [0, 1], [-20, 20]);
    const cardY = useTransform(mouseY, [0, 1], [-20, 20]);
    const cardRotateX = useTransform(springY, [-25, 25], [15, -15]);
    const cardRotateY = useTransform(springX, [-25, 25], [-15, 15]);

    // Case 5: Hologram transforms
    const holoRotateX = useTransform(springY, [-25, 25], [25, -25]);
    const holoRotateY = useTransform(springX, [-25, 25], [-25, 25]);

    // Case 6: Dish transforms
    const dishRotateX = useTransform(springY, [-25, 25], [20, -20]);
    const dishRotateY = useTransform(springX, [-25, 25], [-20, 20]);

    switch (type) {
        case 1: // Telefon
            return (
                <div className={styles.animContainer}>
                    <div className={styles.phoneWrapper}>
                        {/* Konuşma baloncuğu */}
                        <motion.div
                            className={styles.speechBubble}
                            initial={{ opacity: 0, scale: 0.6, y: 10 }}
                            animate={isHovered ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.6, y: 10 }}
                            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                        >
                            {"Alo, Atasoy Teknoloji mi? 👋".split('').map((char, i) => (
                                <motion.span
                                    key={i}
                                    initial={{ opacity: 0 }}
                                    animate={isHovered ? { opacity: 1 } : { opacity: 0 }}
                                    transition={{ delay: i * 0.045, duration: 0.1 }}
                                >
                                    {char === ' ' ? '\u00a0' : char}
                                </motion.span>
                            ))}
                            <div className={styles.bubbleTail} />
                        </motion.div>

                        <motion.div
                            animate={isHovered ? { rotate: [0, 18, -18, 10, -10, 0] } : {}}
                            transition={{ repeat: Infinity, duration: 1.2 }}
                        >
                            <PhoneCall size={52} className={styles['text-primary']} />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0 }}
                            animate={isHovered ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                            transition={{ delay: 0.1 }}
                            className={styles.avatarContainer}
                        >
                            <UserRound size={20} color="white" />
                        </motion.div>
                    </div>
                </div>
            );
        case 2: // Kamera — Göz Animasyonu
            return (
                <div className={styles.animContainer}>
                    <div className="relative flex items-center justify-center w-full h-full">
                        {!isHovered ? (
                            <div className="opacity-40 scale-125">
                                <Video size={64} className="text-gray-500" />
                            </div>
                        ) : (
                            <div className={styles.eyeSocket}>
                                <motion.div
                                    className={styles.eyeIris}
                                    style={{
                                        x: irisX,
                                        y: irisY,
                                    }}
                                >
                                    <div className={styles.eyePupil}>
                                        <div className={styles.eyeGlint} />
                                    </div>
                                </motion.div>
                                <motion.div
                                    className={styles.eyeLid}
                                    animate={isHovered ? { scaleY: 0 } : { scaleY: 1 }}
                                    transition={{ duration: 0.25 }}
                                />
                            </div>
                        )}
                    </div>
                </div>
            );
        case 3: // Yangın Alarm
            return (
                <div className={styles.animContainer}>
                    <div className={styles.fireHub}>
                        <motion.div
                            className={styles.alarmPanel}
                            animate={isHovered ? { backgroundColor: ['#fff1f1', '#fecaca', '#fff1f1'] } : { backgroundColor: '#f9fafb' }}
                            transition={{ repeat: Infinity, duration: 0.6 }}
                        >
                            <motion.div
                                className={styles.sirenIcon}
                                animate={isHovered ? { rotate: [0, -15, 15, -10, 10, 0] } : {}}
                                transition={{ repeat: Infinity, duration: 0.5 }}
                            >
                                <Flame size={28} color={isHovered ? '#dc2626' : '#94a3b8'} />
                            </motion.div>

                            <div className={styles.ledRow}>
                                {[0, 0.15, 0.3].map((delay, i) => (
                                    <motion.div
                                        key={i}
                                        className={styles.alarmLed}
                                        animate={isHovered
                                            ? { backgroundColor: ['#dc2626', '#fca5a5', '#dc2626'], boxShadow: ['0 0 8px #dc2626', '0 0 2px #fca5a5', '0 0 8px #dc2626'] }
                                            : { backgroundColor: '#d1d5db', boxShadow: 'none' }
                                        }
                                        transition={{ repeat: Infinity, duration: 0.5, delay }}
                                    />
                                ))}
                            </div>
                        </motion.div>

                        <motion.div
                            className={styles.alarmText}
                            initial={{ opacity: 0, y: 6 }}
                            animate={isHovered ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
                            transition={{ duration: 0.25 }}
                        >
                            <motion.span
                                animate={isHovered ? { color: ['#dc2626', '#b91c1c', '#dc2626'] } : {}}
                                transition={{ repeat: Infinity, duration: 0.6 }}
                            >
                                &#x26A0; YANGIN ALGILANDI
                            </motion.span>
                        </motion.div>
                    </div>
                </div>
            );
        case 4: // Geçiş Kontrol (Fingerprint)
            return (
                <div className={styles.animContainer}>
                    <div className={styles.accessHub}>
                        <div className={styles.fingerprintContainer}>
                            <Fingerprint
                                size={52}
                                color={isHovered ? '#22c55e' : '#94a3b8'}
                                style={{ transition: 'color 0.3s' }}
                            />
                            {isHovered && (
                                <>
                                    <motion.div
                                        className={styles.scanLineFinger}
                                        animate={{ top: ['0%', '100%', '0%'] }}
                                        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                                    />
                                    <motion.div
                                        className={styles.biometricText}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                    >
                                        SCANNING...
                                    </motion.div>
                                </>
                            )}
                        </div>
                        <motion.div
                            className={styles.accessCard}
                            style={{
                                x: cardX,
                                y: cardY,
                                rotateX: cardRotateX,
                                rotateY: cardRotateY,
                                opacity: isHovered ? 1 : 0.2,
                                scale: isHovered ? 1.1 : 0.8
                            }}
                        >
                            <UserRound size={12} style={{ marginRight: 4 }} />
                            <span>ID CARD</span>
                        </motion.div>
                    </div>
                </div>
            );
        case 5: // Yazılım (Digital Rain)
            return (
                <div className={styles.animContainer}>
                    <div className={styles.hologramContainer}>
                        <motion.div
                            className={styles.hologramScreen}
                            style={{
                                rotateX: holoRotateX,
                                rotateY: holoRotateY,
                                y: isHovered ? -10 : 0,
                                scale: isHovered ? 1.1 : 1
                            }}
                        >
                            <div className={styles.scanLine}></div>
                            <div className="flex flex-col gap-1">
                                {[0, 1, 2, 3, 4].map((i) => (
                                    <motion.div
                                        key={i}
                                        style={{ fontFamily: 'monospace', fontSize: '6px', color: 'var(--primary-light)', opacity: 0.8 }}
                                        animate={{ x: isHovered ? [0, 5, 0] : 0 }}
                                        transition={{ repeat: Infinity, duration: 2, delay: i * 0.2 }}
                                    >
                                        {`0101101010010101 ${i}`}
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                        {isHovered && Array.from({ length: 12 }).map((_, i) => (
                            <motion.div
                                key={i}
                                initial={{ y: -20, opacity: 0 }}
                                animate={{ y: 20, opacity: [0, 1, 0] }}
                                transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.1, ease: "linear" }}
                                style={{
                                    position: 'absolute',
                                    left: `${(i / 12) * 100}%`,
                                    fontSize: '8px',
                                    color: 'var(--primary)',
                                    fontFamily: 'monospace'
                                }}
                            >
                                {Math.random() > 0.5 ? '1' : '0'}
                            </motion.div>
                        ))}

                        {/* Veri Parçacıkları (Floating Bits) */}
                        {isHovered && [0, 1, 2, 3, 4, 5].map((i) => (
                            <motion.div
                                key={`bit-${i}`}
                                className="absolute w-1 h-1 bg-primary-light rounded-full"
                                initial={{ x: 0, y: 0, opacity: 0 }}
                                animate={{
                                    x: (i % 2 === 0 ? 1 : -1) * (30 + (i * 10)),
                                    y: (i % 3 === 0 ? -1 : 1) * (30 + (i * 10)),
                                    opacity: [0, 1, 0]
                                }}
                                transition={{ repeat: Infinity, duration: 2, delay: i * 0.3 }}
                            />
                        ))}
                    </div>
                </div>
            );
        case 6: // Görüntü Yayın (Broadcast)
            return (
                <div className={styles.animContainer}>
                    <Tv size={52} className={isHovered ? "text-primary" : "text-gray-400"} style={{ transition: 'color 0.3s' }} />
                </div>
            );

        default:
            return <div className={styles.animContainer}><ShieldCheck size={52} color="var(--primary)" /></div>;
    }
});

ServiceAnimation.displayName = 'ServiceAnimation';

const InteractiveCard = ({ service, index }: { service: any, index: number }) => {
    const [isHovered, setIsHovered] = React.useState(false);
    const mouseX = useMotionValue(0.5);
    const mouseY = useMotionValue(0.5);

    const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        mouseX.set(x);
        mouseY.set(y);

        e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
        e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    }, [mouseX, mouseY]);

    return (
        <motion.div
            className={styles.serviceCard}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-50px" }}
            transition={{ delay: index * 0.08, duration: 0.8, ease: "easeOut" }}
        >
            <div className={styles.cardTag}>{service.tag}</div>
            <div className={styles.cardContent}>
                <ServiceAnimation type={service.id} mouseX={mouseX} mouseY={mouseY} isHovered={isHovered} />
                <h3 style={{ fontSize: '1.45rem', fontWeight: 900, marginBottom: '14px', color: 'var(--text-primary)', letterSpacing: '-0.5px' }}>{service.title}</h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '0.98rem', marginBottom: '28px', flex: 1 }}>{service.desc}</p>
                <Link href="/iletisim" className="group flex items-center gap-2 font-black text-primary text-sm tracking-wider uppercase">
                    <span className="relative overflow-hidden inline-block">
                        <span className="inline-block transition-transform duration-300 group-hover:-translate-y-full">Teklif Al</span>
                        <span className="absolute left-0 top-full inline-block transition-transform duration-300 group-hover:-translate-y-full">Hemen Başla</span>
                    </span>
                    <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" size={18} />
                </Link>
            </div>
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
        </motion.div>
    );
};

export default function HizmetlerPage() {
    const mainServices = useMemo(() => [
        { id: 1, title: "TELEFON SANTRALLERİ", tag: "İletişim", desc: "Karel %100 Yerli teknoloji ile kesintisiz iletişim." },
        { id: 2, title: "KAMERA SİSTEMLERİ", tag: "Güvenlik", desc: "Akıllı analizler ile 7/24 denetim ve koruma." },
        { id: 3, title: "YANGIN ALARMI", tag: "Emniyet", desc: "Global standartlarda algılama sistemleri." },
        { id: 4, title: "GEÇİŞ KONTROL", tag: "Kontrol", desc: "Plaka tanıma ve biyometrik giriş sistemleri." },
        { id: 5, title: "YAZILIM ÇÖZÜMLERİ", tag: "Yazılım", desc: "İhtiyaca özel ERP ve entegrasyon yazılımları." },
        { id: 6, title: "GÖRÜNTÜ & YAYIN", tag: "Yayın", desc: "Merkezi uydu ve görüntüleme ağları." }
    ], []);

    return (
        <div className={styles.servicesPage}>
            <GlobalCableBackground />
            {/* ── 1. ANA HERO BAŞLIĞI ── */}
            <section className={styles.hero}>
                <div className={styles.heroInner}>
                    <motion.div
                        className={styles.heroBadge}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        Hizmet Alanlarımız
                    </motion.div>
                    <motion.h1
                        className={styles.heroTitle}
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false }}
                        transition={{ delay: 0.15, duration: 0.7 }}
                    >
                        Hizmet Verdiğimiz <span>Alanlar</span>
                    </motion.h1>
                    <motion.p
                        className={styles.heroDesc}
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false }}
                        transition={{ delay: 0.35, duration: 0.7 }}
                    >
                        Uzman kadromuz ve dünya markası çözüm ortaklarımızla teknoloji dünyasında yanınızdayız.
                    </motion.p>
                    <motion.div
                        className={styles.heroDivider}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.55 }}
                    >
                        <div className={styles.heroDividerDot} />
                    </motion.div>
                </div>
            </section>

            {/* ── 2. DEPARTMAN PROFİLİ & SÜREÇ ── */}
            <section className={styles.deptSection} style={{ paddingTop: '40px' }}>
                <div className="container">
                    <div className={styles.deptGrid}>
                        <div className={styles.deptContent}>
                            <div className={styles.deptTitleGroup}>
                                <span className={styles.deptBadge}>Atasoy Teknoloji Departman Profili</span>
                                <h2 className={styles.deptMainTitle}>
                                    Zayıf Akım ve <br /><span>Yapısal Kablolama</span>
                                </h2>
                            </div>

                            <div className={styles.deptTextContent}>
                                <p className={styles.deptLead}>
                                    Atasoy Teknoloji, kent yaşamının ve gelişen teknolojinin ihtiyaçlarına kesin çözümler üretmek için kurulmuştur.
                                </p>
                                <p className={styles.deptSubText}>
                                    Kuruluşumuzdan bu yana sürdürdüğümüz <strong>“zayıf akım”</strong> faaliyetlerini uzman bir kadro ve yeni bir vizyonla sürdürüyoruz.
                                </p>
                            </div>

                            <motion.div
                                className={styles.faaliyetBox}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: false, margin: "-50px" }}
                            >
                                <h3 className={styles.faaliyetTitle}>Faaliyet Alanlarımız</h3>
                                <p className={styles.deptSubText}>
                                    Güvenlik, iletişim ve bilgi akışı altyapılarını uçtan uca tasarlıyoruz. Sistemlerin entegre çalışabilmesi için 24 saat kesintisiz destek sunuyoruz.
                                </p>
                            </motion.div>
                        </div>

                        <div className={styles.deptVisualContainer}>
                            <motion.div
                                className={styles.deptImageWrapper}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: false, margin: "-50px" }}
                            >
                                <Image
                                    src="/images/zayif-akim-infr.png"
                                    alt="Zayıf Akım Altyapı ve Kablolama"
                                    fill
                                    style={{ objectFit: 'cover' }}
                                />
                                <div className={styles.experienceBadge}>
                                    <span className={styles.expNumber}>32+</span>
                                    <span className={styles.expText}>Yıllık Tecrübe</span>
                                </div>
                            </motion.div>
                        </div>
                    </div>

                    {/* HİZMET SÜRECİ */}
                    <div className={styles.processWrapper}>
                        <div className="text-center mb-16">
                            <h4 className="text-4xl font-black text-gray-900 tracking-tight">
                                Profesyonel Hizmet Sürecimiz
                            </h4>
                            <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full" />
                        </div>

                        <div className={styles.processSteps}>
                            {[
                                { title: "Keşif", icon: Search, desc: "Süreç başlangıcında yerinde analiz ve hassas ihtiyaç tespiti yapıyoruz.", anim: { rotate: [0, -10, 10, -10, 0] } },
                                { title: "Teklif", icon: FileText, desc: "İhtiyaçlarınıza en uygun çözümleri şeffaf maliyetlerle sunuyoruz.", anim: { y: [0, -5, 0] } },
                                { title: "Üretim", icon: Settings, desc: "Birebir projenize özel donanım ve yazılım hazırlıklarını tamamlıyoruz.", anim: { rotate: 360 } },
                                { title: "Montaj", icon: Hammer, desc: "Sertifikalı teknik ekibimizle profesyonel kurulum gerçekleştiriyoruz.", anim: { rotate: [0, -20, 0] } },
                                { title: "Destek", icon: Headphones, desc: "7/24 Teknik destek ve periyodik bakımlarla sisteminizi koruyoruz.", anim: { scale: [1, 1.2, 1] } }
                            ].map((step, i) => (
                                <motion.div
                                    key={i}
                                    className={styles.stepCard}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: false, margin: "-80px" }}
                                    variants={{
                                        hidden: { opacity: 0, y: 30 },
                                        visible: {
                                            opacity: 1,
                                            y: 0,
                                            transition: {
                                                duration: 0.6,
                                                delay: i * 0.15,
                                                ease: "easeOut"
                                            }
                                        }
                                    }}
                                    whileHover="hover"
                                >

                                    {i < 4 && (
                                        <motion.div
                                            className={styles.stepConnector}
                                            initial={{ scaleX: 0 }}
                                            whileInView={{ scaleX: 1 }}
                                            transition={{ delay: (i * 0.15) + 0.4, duration: 0.5 }}
                                            style={{ originX: 0 }}
                                        />
                                    )}

                                    <motion.div
                                        className={styles.stepIcon}
                                        variants={{
                                            hover: { y: -5, transition: { type: "spring", stiffness: 400, damping: 10 } },
                                            visible: {
                                                scale: [0.8, 1.1, 1],
                                                transition: { delay: (i * 0.15) + 0.2, duration: 0.4 }
                                            }
                                        }}
                                    >
                                        <motion.div
                                            variants={{
                                                hover: step.title === "Üretim"
                                                    ? { rotate: 360, transition: { repeat: Infinity, duration: 2, ease: "linear" } }
                                                    : { ...step.anim, transition: { repeat: Infinity, duration: 1.5, ease: "easeInOut" } }
                                            }}
                                        >
                                            <step.icon size={32} />
                                        </motion.div>
                                    </motion.div>
                                    <h5 className={styles.stepTitle}>{step.title}</h5>
                                    <p className={styles.stepDesc}>{step.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ── 4. SERVİS KARTLARI ── */}
            <div className="py-20 text-center bg-gray-50 border-y border-gray-100">
                <div className="container">
                    <h2 className="text-3xl font-black text-gray-800">Uzmanlık Alanlarımız</h2>
                    <p className="text-gray-500 mt-2">İhtiyacınıza yönelik profesyonel teknoloji çözümlerimiz.</p>
                </div>
            </div>

            <section className={styles.servicesSection}>
                <div className="container">
                    <div className={styles.servicesGrid}>
                        {mainServices.map((service, i) => (
                            <InteractiveCard key={service.id} service={service} index={i} />
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CTA ── */}
            <section className={styles.ctaSection}>
                <div className="container">
                    <motion.div
                        className={styles.ctaBox}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false, margin: "-50px" }}
                    >
                        <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 900, color: 'white', marginBottom: '32px', letterSpacing: '-1.5px', position: 'relative', zIndex: 1 }}>
                            Projeniz İçin Teklif Alın
                        </h2>
                        <Link
                            href="/iletisim"
                            style={{
                                background: 'white',
                                color: 'var(--primary)',
                                padding: '18px 48px',
                                borderRadius: '100px',
                                fontWeight: 900,
                                fontSize: '1.1rem',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '12px',
                                transition: 'all 0.3s',
                                boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
                                position: 'relative',
                                zIndex: 1
                            }}
                        >
                            Hemen İletişime Geçin <ChevronRight size={22} />
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}