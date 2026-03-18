"use client";

import React, { useState, useEffect } from 'react';
import { Save, Layers } from 'lucide-react';
import styles from '../ServicesPageManager.module.css';

export default function ZayifAkimManager() {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetch('/api/content')
            .then(res => res.json())
            .then(d => {
                setData(d.servicesPage?.about || {});
                setLoading(false);
            });
    }, []);

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        const fd = new FormData(e.currentTarget as HTMLFormElement);
        const about = {
            ...data,
            badge: fd.get('badge'),
            title: fd.get('title'),
            p1: fd.get('p1'),
            p2: fd.get('p2'),
            faaliyetTitle: fd.get('faaliyetTitle'),
            faaliyetDesc: fd.get('faaliyetDesc'),
            experience: fd.get('experience')
        };

        const res = await fetch('/api/content');
        const allContent = await res.json();
        allContent.servicesPage.about = about;

        await fetch('/api/content', {
            method: 'POST',
            body: JSON.stringify(allContent),
            headers: { 'Content-Type': 'application/json' }
        });
        setData(about);
        setSaving(false);
    };

    if (loading) return <div>Yükleniyor...</div>;

    return (
        <div className={styles.container}>
            <form onSubmit={handleSave} className={styles.card}>
                <div className={styles.cardHeader}>
                    <Layers size={20} />
                    <h2>Zayıf Akım Bölümü Yönetimi</h2>
                </div>
                <div className={styles.inputGroup}>
                    <label>Bölüm Kartı (Badge)</label>
                    <input name="badge" defaultValue={data.badge} />
                </div>
                <div className={styles.inputGroup}>
                    <label>Bölüm Başlığı</label>
                    <input name="title" defaultValue={data.title} />
                </div>
                <div className={styles.inputGroup}>
                    <label>Paragraf 1</label>
                    <textarea name="p1" defaultValue={data.p1} rows={3} />
                </div>
                <div className={styles.inputGroup}>
                    <label>Paragraf 2</label>
                    <textarea name="p2" defaultValue={data.p2} rows={3} />
                </div>
                <div className={styles.inputGroup}>
                    <label>Tecrübe Sayısı (32+)</label>
                    <input name="experience" defaultValue={data.experience} />
                </div>
                <div className={styles.divider}>Faaliyet Alanları Kutusu</div>
                <div className={styles.inputGroup}>
                    <label>Kutu Başlık</label>
                    <input name="faaliyetTitle" defaultValue={data.faaliyetTitle} />
                </div>
                <div className={styles.inputGroup}>
                    <label>Kutu Açıklama</label>
                    <textarea name="faaliyetDesc" defaultValue={data.faaliyetDesc} rows={4} />
                </div>
                <button type="submit" className={styles.saveBtn} disabled={saving}>
                    <Save size={18} /> {saving ? 'Kaydediliyor...' : 'Değişiklikleri Kaydet'}
                </button>
            </form>
        </div>
    );
}
