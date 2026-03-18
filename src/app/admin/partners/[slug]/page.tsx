"use client";

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Save, Users, Globe, Layout } from 'lucide-react';
import styles from '../Partners.module.css';

export default function PartnerManager() {
    const { slug } = useParams() as { slug: string };
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetch('/api/content')
            .then(res => res.json())
            .then(d => {
                setData(d.partners?.[slug] || {});
                setLoading(false);
            });
    }, [slug]);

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
        if (!allContent.partners) allContent.partners = {};
        allContent.partners[slug] = updated;

        await fetch('/api/content', {
            method: 'POST',
            body: JSON.stringify(allContent),
            headers: { 'Content-Type': 'application/json' }
        });
        setData(updated);
        setSaving(false);
    };

    if (loading) return <div>Yükleniyor...</div>;

    const partnerName = slug.charAt(0).toUpperCase() + slug.slice(1);

    return (
        <div className={styles.container}>
            <form onSubmit={handleSave} className={styles.card}>
                <div className={styles.cardHeader}>
                    <Users size={20} />
                    <h2>{partnerName} Sayfa Yönetimi</h2>
                </div>
                
                <div className={styles.inputGroup}>
                    <label>Sayfa Üst Yazısı (Badge)</label>
                    <input name="badge" defaultValue={data.badge} />
                </div>

                <div className={styles.inputGroup}>
                    <label>Sayfa Ana Başlığı</label>
                    <input name="title" defaultValue={data.title} />
                </div>

                <div className={styles.inputGroup}>
                    <label>Açıklama Metni</label>
                    <textarea name="desc" defaultValue={data.desc} rows={6} />
                </div>

                <div className={styles.stickyBar}>
                    <button type="submit" className={styles.saveBtn} disabled={saving}>
                        <Save size={18} /> {saving ? 'Kaydediliyor...' : 'Sayfa İçeriğini Güncelle'}
                    </button>
                </div>
            </form>
        </div>
    );
}
