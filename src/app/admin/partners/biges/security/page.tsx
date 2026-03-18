"use client";

import React, { useState, useEffect } from 'react';
import { Save, Shield } from 'lucide-react';
import styles from '../../Partners.module.css';

export default function BigesSecurity() {
    const [security, setSecurity] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetch('/api/content')
            .then(res => res.json())
            .then(d => {
                setSecurity(d.partners?.biges?.security || []);
                setLoading(false);
            });
    }, []);

    const updateSecurity = (idx: number, field: string, value: string) => {
        const updated = [...security];
        updated[idx][field] = value;
        setSecurity(updated);
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        const res = await fetch('/api/content');
        const allContent = await res.json();
        allContent.partners.biges.security = security;

        await fetch('/api/content', {
            method: 'POST',
            body: JSON.stringify(allContent),
            headers: { 'Content-Type': 'application/json' }
        });
        setSaving(false);
    };

    if (loading) return <div>Yükleniyor...</div>;

    return (
        <div className={styles.container}>
            <form onSubmit={handleSave} className={styles.card}>
                <div className={styles.cardHeader}>
                    <Shield size={20} />
                    <h2>Biges Güvenlik Teknolojileri</h2>
                </div>

                <div className={styles.solutionsGrid}>
                    {security.map((s: any, i: number) => (
                        <div key={i} className={styles.solutionBox}>
                            <div className={styles.inputGroup}>
                                <label>Teknoloji Başlığı</label>
                                <input value={s.title} onChange={(e) => updateSecurity(i, 'title', e.target.value)} />
                            </div>
                            <div className={styles.inputGroup}>
                                <label>Detaylar</label>
                                <textarea value={s.desc} rows={3} onChange={(e) => updateSecurity(i, 'desc', e.target.value)} />
                            </div>
                        </div>
                    ))}
                </div>

                <button type="submit" className={styles.saveBtn} disabled={saving}>
                    <Save size={18} /> {saving ? 'Kaydediliyor...' : 'Teknolojileri Güncelle'}
                </button>
            </form>
        </div>
    );
}
