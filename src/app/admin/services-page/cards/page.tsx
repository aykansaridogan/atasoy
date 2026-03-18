"use client";

import React, { useState, useEffect } from 'react';
import { Save, LayoutGrid } from 'lucide-react';
import styles from '../ServicesPageManager.module.css';

export default function CardsManager() {
    const [cards, setCards] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetch('/api/content')
            .then(res => res.json())
            .then(d => {
                setCards(d.servicesPage?.interactive || []);
                setLoading(false);
            });
    }, []);

    const updateCard = (id: number, field: string, value: string) => {
        setCards(prev => prev.map(c => c.id === id ? { ...c, [field]: value } : c));
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        const res = await fetch('/api/content');
        const allContent = await res.json();
        allContent.servicesPage.interactive = cards;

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
            <form onSubmit={handleSave} className={styles.formGrid}>
                <div className={styles.headerBox}>
                    <LayoutGrid size={28} />
                    <div>
                        <h2>Hizmet Kartları Yönetimi</h2>
                        <p>Hizmetler sayfasındaki 6 adet interaktif animasyonlu hizmet kartını buradan düzenleyebilirsiniz.</p>
                    </div>
                </div>

                <div className={styles.cardsGrid}>
                    {cards.map((card) => (
                        <div key={card.id} className={styles.cardItem}>
                            <div className={styles.cardIdBadge}>Kart #{card.id}</div>
                            <div className={styles.inputGroup}>
                                <label>Başlık</label>
                                <input value={card.title} onChange={(e) => updateCard(card.id, 'title', e.target.value)} />
                            </div>
                            <div className={styles.inputGroup}>
                                <label>Etiket (Tag)</label>
                                <input value={card.tag} onChange={(e) => updateCard(card.id, 'tag', e.target.value)} />
                            </div>
                            <div className={styles.inputGroup}>
                                <label>Açıklama</label>
                                <textarea value={card.desc} rows={3} onChange={(e) => updateCard(card.id, 'desc', e.target.value)} />
                            </div>
                        </div>
                    ))}
                </div>

                <div className={styles.stickyBar}>
                    <button type="submit" className={styles.saveBtn} disabled={saving}>
                        <Save size={18} /> {saving ? 'Kartları Kaydet' : 'Değişiklikleri Kaydet'}
                    </button>
                </div>
            </form>
        </div>
    );
}
