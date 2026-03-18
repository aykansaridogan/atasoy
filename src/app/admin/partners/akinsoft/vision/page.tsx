"use client";

import React, { useState, useEffect } from 'react';
import { Save, History } from 'lucide-react';
import styles from '../../Partners.module.css';

export default function AkinsoftVision() {
    const [visions, setVisions] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetch('/api/content')
            .then(res => res.json())
            .then(d => {
                setVisions(d.partners?.akinsoft?.visions || []);
                setLoading(false);
            });
    }, []);

    const updateVision = (idx: number, field: string, value: string) => {
        const updated = [...visions];
        updated[idx][field] = value;
        setVisions(updated);
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        const res = await fetch('/api/content');
        const allContent = await res.json();
        allContent.partners.akinsoft.visions = visions;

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
                    <History size={20} />
                    <h2>Akınsoft Vizyon Zaman Çizelgesi</h2>
                </div>
                
                <div className={styles.timelineGrid}>
                    {visions.map((v, i) => (
                        <div key={i} className={styles.timelineItem}>
                            <div className={styles.inputGroup}>
                                <label>Yıl</label>
                                <input value={v.year} onChange={(e) => updateVision(i, 'year', e.target.value)} />
                            </div>
                            <div className={styles.inputGroup}>
                                <label>Hedef / Başarı</label>
                                <textarea value={v.task} rows={2} onChange={(e) => updateVision(i, 'task', e.target.value)} />
                            </div>
                        </div>
                    ))}
                </div>

                <div className={styles.stickyBar}>
                    <button type="submit" className={styles.saveBtn} disabled={saving}>
                        <Save size={18} /> {saving ? 'Kaydediliyor...' : 'Vizyonu Güncelle'}
                    </button>
                </div>
            </form>
        </div>
    );
}
