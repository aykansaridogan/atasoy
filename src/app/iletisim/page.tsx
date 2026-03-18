"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    Phone, 
    Mail, 
    MapPin, 
    Send, 
    MessageSquare, 
    User, 
    Building2,
    Clock,
    ArrowRight,
    Search,
    Laptop,
    CheckCircle2
} from 'lucide-react';
import styles from './Iletisim.module.css';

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
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.23, 1, 0.32, 1] as any } }
};

const branches = [
    {
        id: 'merkez',
        name: 'Simav Merkez Store',
        tag: 'GENEL MERKEZ',
        address: 'Kayacan Caddesi No:30 Simav/Kütahya',
        phone: '+90 274 513 7876',
        phoneForLink: '+902745137876',
        embedSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3080.000000000000!2d28.98!3d39.088!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zS2F5YWNhbiBDZC4gTm86MzAsIFNpbWF2L0vDvHRhaHlh!5e0!3m2!1str!2str!4v1700000000000"
    },
    {
        id: 'sube',
        name: 'Kütahya Şehir Şubesi',
        tag: 'ŞEHİR MERKEZİ',
        address: 'Alipaşa Mahallesi Servi Sokak. No:48/D Merkez/Kütahya',
        phone: '+90 274 333 0287',
        phoneForLink: '+902743330287',
        embedSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1544.1378123456789!2d29.98124!3d39.41834!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zQWxpcGHFn2EgTWguIFNlcnZpIFNrLiBObzo0OC9ELCBNZXJrZXovS8O8dGFoeWE!5e0!3m2!1str!2str!4v1700000000000"
    }
];

export default function IletisimPage() {
    const [activeBranch, setActiveBranch] = useState(branches[0]);
    const [formStatus, setFormStatus] = useState('idle');

    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setFormStatus('sending');
        setTimeout(() => setFormStatus('success'), 1500);
    };

    return (
        <div className={styles.iletisimPage}>
            {/* ── HERO ── */}
            <section className={styles.hero}>
                <div className={styles.heroInner}>
                    <motion.span 
                        className={styles.heroBadge}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                    >
                        Atasoy Yanınızda
                    </motion.span>
                    <motion.h1 
                        className={styles.heroTitle}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        Size Nasıl <br /><span>Yardımcı Olabiliriz?</span>
                    </motion.h1>
                </div>
            </section>

            {/* ── CONTACT INFO SECTION ── */}
            <section className={styles.container}>
                <motion.div 
                    className={styles.contactInfoGrid}
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                >
                    {branches.map((branch) => (
                        <motion.div 
                            key={branch.id} 
                            className={`${styles.infoCard} ${activeBranch.id === branch.id ? styles.activeCard : ''}`}
                            variants={itemVariants}
                            onClick={() => setActiveBranch(branch)}
                            style={{ cursor: 'pointer' }}
                        >
                            <span className={styles.cardTag}>{branch.tag}</span>
                            <h3 className={styles.branchTitle}>{branch.name}</h3>
                            
                            <div className={styles.infoLine}>
                                <div className={styles.infoIcon}><MapPin size={22} /></div>
                                <div className={styles.infoDetails}>
                                    <h4>Adres</h4>
                                    <p>{branch.address}</p>
                                </div>
                            </div>

                            <div className={styles.infoLine}>
                                <div className={styles.infoIcon}><Phone size={22} /></div>
                                <div className={styles.infoDetails}>
                                    <h4>Telefon</h4>
                                    <a href={`tel:${branch.phoneForLink}`}>{branch.phone}</a>
                                </div>
                            </div>

                            <div className={styles.infoLine}>
                                <div className={styles.infoIcon}><Mail size={22} /></div>
                                <div className={styles.infoDetails}>
                                    <h4>E-Posta</h4>
                                    <a href="mailto:bilgi@atasoyelektronik.com.tr">bilgi@atasoyelektronik.com.tr</a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </section>

            {/* ── MAP SECTION ── */}
            <section className={styles.container}>
                <motion.div 
                    className={styles.mapWrapper}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                >
                    <iframe
                        src={activeBranch.embedSrc}
                        className={styles.mapIframe}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    />
                </motion.div>
            </section>

            {/* ── CONTACT FORM SECTION ── */}
            <section className={styles.formSection}>
                <div className={styles.container}>
                    <motion.div 
                        className={styles.formBox}
                        initial={{ opacity: 0, y: 60 }}
                        whileInView={{ opacity: 1, y: 0 }}
                    >
                        <div className="mb-12 text-center md:text-left">
                            <h2 className="text-4xl font-black tracking-tight mb-4">Projenizi Başlatalım</h2>
                            <p className="text-slate-500 font-medium text-lg">Hizmetlerimiz hakkında detaylı bilgi ve teklif almak için formu doldurun.</p>
                        </div>

                        <form onSubmit={handleFormSubmit}>
                            <div className={styles.formGrid}>
                                <div className={styles.formGroup}>
                                    <label className={styles.label}>Adınız Soyadınız</label>
                                    <input type="text" className={styles.input} placeholder="İsim Giriniz" required />
                                </div>
                                <div className={styles.formGroup}>
                                    <label className={styles.label}>E-Posta Adresiniz</label>
                                    <input type="email" className={styles.input} placeholder="E-Posta Adresiniz" required />
                                </div>
                                <div className={styles.formGroup}>
                                    <label className={styles.label}>Telefon Numaranız</label>
                                    <input type="tel" className={styles.input} placeholder="0 (5xx) 000 00 00" required />
                                </div>
                                <div className={styles.formGroup}>
                                    <label className={styles.label}>Konu</label>
                                    <input type="text" className={styles.input} placeholder="Mesajınızın Konusu" required />
                                </div>
                                <div className={`${styles.formGroup} ${styles.full}`}>
                                    <label className={styles.label}>Mesajınız</label>
                                    <textarea className={styles.textarea} placeholder="Detaylı bilgi için mesajınızı buraya yazabilirsiniz..." required></textarea>
                                </div>
                            </div>
                            
                            <button 
                                type="submit" 
                                className={styles.submitBtn} 
                                disabled={formStatus === 'sending' || formStatus === 'success'}
                            >
                                {formStatus === 'idle' && <>Mesajı Gönder</>}
                                {formStatus === 'sending' && <>Gönderiliyor...</>}
                                {formStatus === 'success' && <>Mesajınız Başarıyla Alındı!</>}
                            </button>
                        </form>
                    </motion.div>
                </div>
            </section>

            {/* ── UNUTULAN ELITE INFO BLOCK (YENİ TASARIM) ── */}
            <section className={styles.bottomInfoSection}>
                <div className={styles.container}>
                    <div className={styles.infoGrid}>
                        {/* Çalışma Saatleri */}
                        <motion.div 
                            className={styles.infoBlock}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <div className={styles.blockIcon}><Clock size={32} /></div>
                            <h4 className={styles.blockTitle}>Çalışma Saatleri</h4>
                            <p className={styles.blockText}>
                                Pazartesi - Cumartesi<br />
                                09:00 - 19:00
                            </p>
                            <div className="mt-4 flex flex-col gap-1">
                                <span className="text-xs font-black text-slate-300 uppercase letter-spacing-1">Pazar: Kapalı</span>
                            </div>
                        </motion.div>

                        {/* Kurumsal Bilgiler */}
                        <motion.div 
                            className={styles.infoBlock}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                        >
                            <div className={styles.blockIcon}><Building2 size={32} /></div>
                            <h4 className={styles.blockTitle}>Kurumsal Bilgiler</h4>
                            <p className={styles.blockText}>
                                Simav VD / 358 293 8472<br />
                                Atasoy Elektronik San. Tic. Ltd. Şti.
                            </p>
                            <div className="mt-4 flex justify-center gap-3">
                                <CheckCircle2 className="text-green-500" size={16} />
                                <span className="text-xs font-black text-slate-400 uppercase">Resmi Çözüm Ortağı</span>
                            </div>
                        </motion.div>

                        {/* WhatsApp / Bize Yazın */}
                        <motion.div 
                            className={styles.infoBlock}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                        >
                            <div className={styles.blockIcon}><MessageSquare size={32} /></div>
                            <h4 className={styles.blockTitle}>Bize Yazın</h4>
                            <p className={styles.blockText}>
                                WhatsApp üzerinden aktif <br /> teknik destek alabilirsiniz.
                            </p>
                            <a href="https://wa.me/902745137876" target="_blank" rel="noreferrer" className={styles.waBtn}>
                                <MessageSquare size={18} /> WhatsApp'la Başla
                            </a>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
}
