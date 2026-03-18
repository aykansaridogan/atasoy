"use client";

import React, { useState, useEffect } from 'react';
import { Save, Monitor } from 'lucide-react';
import styles from '../ServicesPageManager.module.css';

export default function YazilimManager() {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetch('/api/content')
            .then(res => res.json())
            .then(d => {
                setData(d.servicesPage?.yazilim || {});
                setLoading(false);
            });
    }, []);

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        const fd = new FormData(e.currentTarget as HTMLFormElement);
        const updated = {
            badge: fd.get('badge'),
            title: fd.get('title'),
            desc: fd.get('desc')
        };

        const res = await fetch('/api/content');
        const allContent = await res.json();
        if (!allContent.servicesPage) allContent.servicesPage = {};
        allContent.servicesPage.yazilim = updated;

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
            <form onSubmit={handleSave} className={styles.card}>
                <div className={styles.cardHeader}>
                    <Monitor size={20} />
                    <h2>Hizmetler - Yazılım Bölümü Yönetimi</h2>
                </div>
                <div className={styles.inputGroup}>
                    <label>Üst Yazı (Badge)</label>
                    <input name="badge" defaultValue={data.badge} />
                </div>
                <div className={styles.inputGroup}>
                    <label>Başlık</label>
                    <input name="title" defaultValue={data.title} />
                </div>
                <div className={styles.inputGroup}>
                    <label>Bölüm Açıklaması</label>
                    <textarea name="desc" defaultValue={data.desc} rows={4} />
                </div>
                <button type="submit" className={styles.saveBtn} disabled={saving}>
                    <Save size={18} /> {saving ? 'Kaydediliyor...' : 'Yazılım Bölümünü Güncelle'}
                </button>
            </form>
        </div>
    );
}
