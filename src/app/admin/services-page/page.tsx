"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Save, Layers, Layout, Grid } from 'lucide-react';
import styles from './ServicesPageManager.module.css';

export default function ServicesPageManager() {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetch('/api/content')
            .then(res => res.json())
            .then(d => {
                setData(d.servicesPage || {});
                setLoading(false);
            });
    }, []);

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        const fd = new FormData(e.currentTarget as HTMLFormElement);
        const updated = {
            ...data,
            hero: {
                badge: fd.get('heroBadge'),
                title: fd.get('heroTitle'),
                desc: fd.get('heroDesc')
            },
            about: {
                badge: fd.get('aboutBadge'),
                title: fd.get('aboutTitle'),
                p1: fd.get('aboutP1'),
                p2: fd.get('aboutP2'),
                faaliyetTitle: fd.get('faaliyetTitle'),
                faaliyetDesc: fd.get('faaliyetDesc'),
                experience: fd.get('experience')
            }
        };

        const res = await fetch('/api/content');
        const allContent = await res.json();
        allContent.servicesPage = updated;

        await fetch('/api/content', {
            method: 'POST',
            body: JSON.stringify(allContent),
            headers: { 'Content-Type': 'application/json' }
        });
        setData(updated);
        setSaving(false);
    };

    if (loading) return <div>Yükleniyor...</div>;

    return (
        <div className={styles.container}>
            <form onSubmit={handleSave} className={styles.formGrid}>
                {/* Hero Section */}
                <div className={styles.card}>
                    <div className={styles.cardHeader}>
                        <Layout size={20} />
                        <h2>Hero Bölümü</h2>
                    </div>
                    <div className={styles.inputGroup}>
                        <label>Üst Başlık (Badge)</label>
                        <input name="heroBadge" defaultValue={data.hero?.badge} />
                    </div>
                    <div className={styles.inputGroup}>
                        <label>Başlık</label>
                        <input name="heroTitle" defaultValue={data.hero?.title} />
                    </div>
                    <div className={styles.inputGroup}>
                        <label>Açıklama</label>
                        <textarea name="heroDesc" defaultValue={data.hero?.desc} rows={3} />
                    </div>
                </div>

                {/* About & Dept Section */}
                <div className={styles.card}>
                    <div className={styles.cardHeader}>
                        <Layers size={20} />
                        <h2>Departman & Detaylar</h2>
                    </div>
                    <div className={styles.inputGroup}>
                        <label>Departman Badge</label>
                        <input name="aboutBadge" defaultValue={data.about?.badge} />
                    </div>
                    <div className={styles.inputGroup}>
                        <label>Departman Başlık</label>
                        <input name="aboutTitle" defaultValue={data.about?.title} />
                    </div>
                    <div className={styles.inputGroup}>
                        <label>Paragraf 1</label>
                        <textarea name="aboutP1" defaultValue={data.about?.p1} rows={3} />
                    </div>
                    <div className={styles.inputGroup}>
                        <label>Paragraf 2</label>
                        <textarea name="aboutP2" defaultValue={data.about?.p2} rows={3} />
                    </div>
                    <div className={styles.inputGroup}>
                        <label>Tecrübe Yılı (Örn: 32+)</label>
                        <input name="experience" defaultValue={data.about?.experience} />
                    </div>
                </div>

                <div className={styles.card}>
                    <div className={styles.cardHeader}>
                        <Grid size={20} />
                        <h2>Faaliyet Alanları Kutusu</h2>
                    </div>
                    <div className={styles.inputGroup}>
                        <label>Kutu Başlığı</label>
                        <input name="faaliyetTitle" defaultValue={data.about?.faaliyetTitle} />
                    </div>
                    <div className={styles.inputGroup}>
                        <label>Kutu Açıklaması</label>
                        <textarea name="faaliyetDesc" defaultValue={data.about?.faaliyetDesc} rows={4} />
                    </div>
                </div>

                <div className={styles.stickyBar}>
                    <button type="submit" className={styles.saveBtn} disabled={saving}>
                        <Save size={18} /> {saving ? 'Kaydediliyor...' : 'Değişiklikleri Uygula'}
                    </button>
                </div>
            </form>
        </div>
    );
}
