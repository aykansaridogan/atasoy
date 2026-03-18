"use client";

import React, { useState, useEffect } from 'react';
import { Save, LayoutGrid } from 'lucide-react';
import styles from '../../Partners.module.css';

export default function AkinsoftSolutions() {
    const [solutions, setSolutions] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetch('/api/content')
            .then(res => res.json())
            .then(d => {
                setSolutions(d.partners?.akinsoft?.solutions || []);
                setLoading(false);
            });
    }, []);

    const updateSolution = (idx: number, field: string, value: string) => {
        const updated = [...solutions];
        updated[idx][field] = value;
        setSolutions(updated);
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        const res = await fetch('/api/content');
        const allContent = await res.json();
        allContent.partners.akinsoft.solutions = solutions;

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
                    <LayoutGrid size={20} />
                    <h2>Akınsoft Sektörel Çözümler</h2>
                </div>

                <div className={styles.solutionsGrid}>
                    {solutions.map((s, i) => (
                        <div key={i} className={styles.solutionBox}>
                            <div className={styles.inputGroup}>
                                <label>Çözüm Başlığı</label>
                                <input value={s.title} onChange={(e) => updateSolution(i, 'title', e.target.value)} />
                            </div>
                            <div className={styles.inputGroup}>
                                <label>Açıklama</label>
                                <textarea value={s.desc} rows={3} onChange={(e) => updateSolution(i, 'desc', e.target.value)} />
                            </div>
                        </div>
                    ))}
                </div>

                <div className={styles.stickyBar}>
                    <button type="submit" className={styles.saveBtn} disabled={saving}>
                        <Save size={18} /> {saving ? 'Kaydediliyor...' : 'Çözümleri Güncelle'}
                    </button>
                </div>
            </form>
        </div>
    );
}
