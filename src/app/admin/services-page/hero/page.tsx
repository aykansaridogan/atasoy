"use client";

import React, { useState, useEffect } from 'react';
import { Save, Layout } from 'lucide-react';
import styles from '../ServicesPageManager.module.css';

export default function ServicesHeroManager() {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetch('/api/content')
            .then(res => res.json())
            .then(d => {
                setData(d.servicesPage?.hero || {});
                setLoading(false);
            });
    }, []);

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        const fd = new FormData(e.currentTarget as HTMLFormElement);
        const hero = {
            badge: fd.get('badge'),
            title: fd.get('title'),
            desc: fd.get('desc')
        };

        const res = await fetch('/api/content');
        const allContent = await res.json();
        if (!allContent.servicesPage) allContent.servicesPage = {};
        allContent.servicesPage.hero = hero;

        await fetch('/api/content', {
            method: 'POST',
            body: JSON.stringify(allContent),
            headers: { 'Content-Type': 'application/json' }
        });
        setData(hero);
        setSaving(false);
    };

    if (loading) return <div>Yükleniyor...</div>;

    return (
        <div className={styles.container}>
            <form onSubmit={handleSave} className={styles.card}>
                <div className={styles.cardHeader}>
                    <Layout size={20} />
                    <h2>Hizmetler Sayfası Hero Yönetimi</h2>
                </div>
                <div className={styles.inputGroup}>
                    <label>Üst Başlık (Badge)</label>
                    <input name="badge" defaultValue={data.badge} />
                </div>
                <div className={styles.inputGroup}>
                    <label>Ana Başlık</label>
                    <input name="title" defaultValue={data.title} />
                </div>
                <div className={styles.inputGroup}>
                    <label>Alt Açıklama</label>
                    <textarea name="desc" defaultValue={data.desc} rows={4} />
                </div>
                <button type="submit" className={styles.saveBtn} disabled={saving}>
                    <Save size={18} /> {saving ? 'Kaydediliyor...' : 'Hero İçeriğini Güncelle'}
                </button>
            </form>
        </div>
    );
}
