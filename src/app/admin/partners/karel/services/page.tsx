"use client";

import React, { useState, useEffect } from 'react';
import { Save, Wrench } from 'lucide-react';
import styles from '../../Partners.module.css';

export default function KarelServices() {
    const [services, setServices] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetch('/api/content')
            .then(res => res.json())
            .then(d => {
                setServices(d.partners?.karel?.services || []);
                setLoading(false);
            });
    }, []);

    const updateService = (idx: number, field: string, value: string) => {
        const updated = [...services];
        updated[idx][field] = value;
        setServices(updated);
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        const res = await fetch('/api/content');
        const allContent = await res.json();
        allContent.partners.karel.services = services;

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
                    <Wrench size={20} />
                    <h2>Karel Teknik Servis & Güvence</h2>
                </div>

                <div className={styles.solutionsGrid}>
                    {services.map((s: any, i: number) => (
                        <div key={i} className={styles.solutionBox}>
                            <div className={styles.inputGroup}>
                                <label>Hizmet Başlığı</label>
                                <input value={s.title} onChange={(e) => updateService(i, 'title', e.target.value)} />
                            </div>
                            <div className={styles.inputGroup}>
                                <label>Hizmet İçeriği</label>
                                <textarea value={s.desc} rows={3} onChange={(e) => updateService(i, 'desc', e.target.value)} />
                            </div>
                        </div>
                    ))}
                </div>

                <button type="submit" className={styles.saveBtn} disabled={saving}>
                    <Save size={18} /> {saving ? 'Kaydediliyor...' : 'Teknik Servis Bilgilerini Güncelle'}
                </button>
            </form>
        </div>
    );
}
