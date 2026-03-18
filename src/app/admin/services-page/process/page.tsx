"use client";

import React, { useState, useEffect } from 'react';
import { Save, Settings } from 'lucide-react';
import styles from '../ServicesPageManager.module.css';

export default function ProcessManager() {
    const [process, setProcess] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetch('/api/content')
            .then(res => res.json())
            .then(d => {
                setProcess(d.servicesPage?.process || []);
                setLoading(false);
            });
    }, []);

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        
        const res = await fetch('/api/content');
        const allContent = await res.json();
        allContent.servicesPage.process = process;

        await fetch('/api/content', {
            method: 'POST',
            body: JSON.stringify(allContent),
            headers: { 'Content-Type': 'application/json' }
        });
        setSaving(false);
    };

    const updateStep = (id: number, field: string, value: string) => {
        setProcess(prev => prev.map(p => p.id === id ? { ...p, [field]: value } : p));
    };

    if (loading) return <div>Yükleniyor...</div>;

    return (
        <div className={styles.container}>
            <form onSubmit={handleSave} className={styles.formGrid}>
                <div className={styles.headerBox}>
                    <Settings size={28} />
                    <div>
                        <h2>Hizmet Süreci Yönetimi</h2>
                        <p>Müşterilerimize sunduğumuz 5 temel hizmet adımını buradan düzenleyebilirsiniz.</p>
                    </div>
                </div>

                <div className={styles.stepsGrid}>
                    {process.map((step) => (
                        <div key={step.id} className={styles.stepCard}>
                            <div className={styles.stepNumber}>{step.id}</div>
                            <div className={styles.inputGroup}>
                                <label>Adım Başlığı</label>
                                <input 
                                    value={step.title} 
                                    onChange={(e) => updateStep(step.id, 'title', e.target.value)} 
                                />
                            </div>
                            <div className={styles.inputGroup}>
                                <label>Adım Açıklaması</label>
                                <textarea 
                                    value={step.desc} 
                                    rows={3}
                                    onChange={(e) => updateStep(step.id, 'desc', e.target.value)} 
                                />
                            </div>
                        </div>
                    ))}
                </div>

                <div className={styles.stickyBar}>
                    <button type="submit" className={styles.saveBtn} disabled={saving}>
                        <Save size={18} /> {saving ? 'Süreci Kaydet' : 'Değişiklikleri Kaydet'}
                    </button>
                </div>
            </form>
        </div>
    );
}
