"use client";

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Save, Globe } from 'lucide-react';
import styles from '../../Partners.module.css';

export default function PartnerGeneral() {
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
            ...data,
            badge: fd.get('badge'),
            title: fd.get('title'),
            desc: fd.get('desc')
        };

        const res = await fetch('/api/content');
        const allContent = await res.json();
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
                    <Globe size={20} />
                    <h2>{partnerName} Genel Bilgileri</h2>
                </div>
                <div className={styles.inputGroup}>
                    <label>Sayfa Badge</label>
                    <input name="badge" defaultValue={data.badge} />
                </div>
                <div className={styles.inputGroup}>
                    <label>Ana Başlık</label>
                    <input name="title" defaultValue={data.title} />
                </div>
                <div className={styles.inputGroup}>
                    <label>Açıklama</label>
                    <textarea name="desc" defaultValue={data.desc} rows={6} />
                </div>
                <button type="submit" className={styles.saveBtn} disabled={saving}>
                    <Save size={18} /> {saving ? 'Kaydediliyor...' : `${partnerName} Güncelle`}
                </button>
            </form>
        </div>
    );
}
