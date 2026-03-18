"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Save, History, Calendar, Trash2, Plus, X, Laptop } from 'lucide-react';
import styles from './AboutManager.module.css';

export default function AboutManager() {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [showMileModal, setShowMileModal] = useState(false);
    const [editingMile, setEditingMile] = useState<any>(null);

    useEffect(() => {
        fetch('/api/content')
            .then(res => res.json())
            .then(d => {
                setData(d.about || {});
                setLoading(false);
            });
    }, []);

    const handleSave = async (updatedData: any) => {
        setSaving(true);
        const res = await fetch('/api/content');
        const allContent = await res.json();
        allContent.about = updatedData;
        
        await fetch('/api/content', {
            method: 'POST',
            body: JSON.stringify(allContent),
            headers: { 'Content-Type': 'application/json' }
        });
        setData(updatedData);
        setSaving(false);
    };

    if (loading) return <div className={styles.loading}>Yükleniyor...</div>;

    return (
        <div className={styles.container}>
            <div className={styles.grid}>
                {/* Hero & History Section */}
                <div className={styles.mainCard}>
                    <div className={styles.cardHeader}>
                        <History />
                        <h2>Kurumsal Bilgiler</h2>
                    </div>
                    
                    <form className={styles.form} onSubmit={(e) => {
                        e.preventDefault();
                        const fd = new FormData(e.currentTarget);
                        const updated = {
                            ...data,
                            hero: {
                                badge: fd.get('badge'),
                                title: fd.get('title'),
                                image: fd.get('image')
                            },
                            history: {
                                heading: fd.get('heading'),
                                p1: fd.get('p1'),
                                p2: fd.get('p2'),
                                highlight: fd.get('highlight')
                            }
                        };
                        handleSave(updated);
                    }}>
                        <div className={styles.fieldGroup}>
                            <label>Üst Başlık (Badge)</label>
                            <input name="badge" defaultValue={data.hero?.badge} />
                        </div>
                        <div className={styles.fieldGroup}>
                            <label>Sayfa Başlığı</label>
                            <input name="title" defaultValue={data.hero?.title} />
                        </div>
                        <div className={styles.fieldGroup}>
                            <label>Hizmet Başlığı</label>
                            <input name="heading" defaultValue={data.history?.heading} />
                        </div>
                        <div className={styles.fieldGroup}>
                            <label>Tarihçe Paragraf 1</label>
                            <textarea name="p1" defaultValue={data.history?.p1} rows={3} />
                        </div>
                        <div className={styles.fieldGroup}>
                            <label>Tarihçe Paragraf 2</label>
                            <textarea name="p2" defaultValue={data.history?.p2} rows={3} />
                        </div>
                        <div className={styles.fieldGroup}>
                            <label>Öne Çıkan Not</label>
                            <textarea name="highlight" defaultValue={data.history?.highlight} rows={2} />
                        </div>
                        
                        <button type="submit" className={styles.saveBtn} disabled={saving}>
                            <Save size={18} /> {saving ? 'Kaydediliyor...' : 'Değişiklikleri Kaydet'}
                        </button>
                    </form>
                </div>

                {/* Milestones Section */}
                <div className={styles.sideCard}>
                    <div className={styles.cardHeader}>
                        <div className={styles.titleWithIcon}>
                            <Calendar />
                            <h2>Zaman Çizelgesi</h2>
                        </div>
                        <button className={styles.addBtn} onClick={() => { setEditingMile(null); setShowMileModal(true); }}>
                            <Plus size={16} /> Ekle
                        </button>
                    </div>

                    <div className={styles.milestoneList}>
                        {data.milestones?.map((mile: any, idx: number) => (
                            <div key={idx} className={styles.mileItem}>
                                <div className={styles.mileInfo}>
                                    <span className={styles.mileYear}>{mile.year}</span>
                                    <h3>{mile.title}</h3>
                                </div>
                                <div className={styles.mileActions}>
                                    <button onClick={() => { setEditingMile({...mile, idx}); setShowMileModal(true); }}><Laptop size={14}/></button>
                                    <button className={styles.delete} onClick={() => {
                                        const updated = {...data, milestones: data.milestones.filter((_:any, i:number) => i !== idx)};
                                        handleSave(updated);
                                    }}><Trash2 size={14}/></button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {showMileModal && (
                    <div className={styles.modalOverlay}>
                        <motion.div className={styles.modal} initial={{scale:0.9, opacity:0}} animate={{scale:1, opacity:1}}>
                            <div className={styles.modalHeader}>
                                <h3>{editingMile ? 'Kilometre Taşı Düzenle' : 'Yeni Ekle'}</h3>
                                <button onClick={() => setShowMileModal(false)}><X /></button>
                            </div>
                            <form className={styles.modalBody} onSubmit={(e) => {
                                e.preventDefault();
                                const fd = new FormData(e.currentTarget);
                                const item = { year: fd.get('year'), title: fd.get('mtitle'), desc: fd.get('mdesc') };
                                let newMiles = [...(data.milestones || [])];
                                if (editingMile) newMiles[editingMile.idx] = item;
                                else newMiles.push(item);
                                handleSave({...data, milestones: newMiles});
                                setShowMileModal(false);
                            }}>
                                <div className={styles.inputGroup}><label>Yıl</label><input name="year" defaultValue={editingMile?.year} required /></div>
                                <div className={styles.inputGroup}><label>Başlık</label><input name="mtitle" defaultValue={editingMile?.title} required /></div>
                                <div className={styles.inputGroup}><label>Açıklama</label><textarea name="mdesc" defaultValue={editingMile?.desc} required /></div>
                                <button type="submit" className={styles.saveBtn}>Kaydet</button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
