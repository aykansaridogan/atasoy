"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Edit3, Save, X, Layers } from 'lucide-react';
import styles from './CategoriesManager.module.css';

export default function CategoriesManager() {
    const [categories, setCategories] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [editingCat, setEditingCat] = useState<any | null>(null);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);

    useEffect(() => {
        fetch('/api/content')
            .then(res => res.json())
            .then(d => {
                setCategories(d.referenceCategories || []);
                setLoading(false);
            });
    }, []);

    const handleSave = async (updated: any[]) => {
        const res = await fetch('/api/content');
        const all = await res.json();
        all.referenceCategories = updated;

        await fetch('/api/content', {
            method: 'POST',
            body: JSON.stringify(all),
            headers: { 'Content-Type': 'application/json' }
        });
        setCategories(updated);
        setEditingCat(null);
        setIsAddModalOpen(false);
    };

    const deleteCat = (id: string) => {
        if (confirm('Bu kategoriyi silmek istediğinizden emin misiniz?')) {
            handleSave(categories.filter(c => c.id !== id));
        }
    };

    if (loading) return <div>Yükleniyor...</div>;

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <button 
                    className={styles.addBtn}
                    onClick={() => setIsAddModalOpen(true)}
                >
                    <Plus size={20} /> Yeni Kategori Ekle
                </button>
            </div>

            <div className={styles.grid}>
                {categories.map((cat) => (
                    <motion.div key={cat.id} className={styles.card}>
                        <div className={styles.catInfo}>
                            <Layers className={styles.icon} />
                            <div>
                                <h3>{cat.label}</h3>
                                <span className={styles.idTag}>Slug: {cat.id}</span>
                            </div>
                        </div>
                        <div className={styles.actions}>
                            <button onClick={() => setEditingCat(cat)} className={styles.editBtn}>
                                <Edit3 size={16} />
                            </button>
                            <button onClick={() => deleteCat(cat.id)} className={styles.deleteBtn}>
                                <Trash2 size={16} />
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>

            <AnimatePresence>
                {(isAddModalOpen || editingCat) && (
                    <div className={styles.modalOverlay}>
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className={styles.modal}>
                            <div className={styles.modalHeader}>
                                <h2>{editingCat ? 'Kategoriyi Düzenle' : 'Yeni Kategori'}</h2>
                                <button onClick={() => { setIsAddModalOpen(false); setEditingCat(null); }}><X size={20} /></button>
                            </div>
                            <form onSubmit={(e) => {
                                e.preventDefault();
                                const fd = new FormData(e.currentTarget);
                                const data = Object.fromEntries(fd.entries()) as any;
                                if (editingCat) {
                                    handleSave(categories.map(c => c.id === editingCat.id ? { ...c, ...data } : c));
                                } else {
                                    handleSave([...categories, data]);
                                }
                            }} className={styles.modalBody}>
                                <div className={styles.inputGroup}>
                                    <label>Kategori Etiketi (Görünen İsim)</label>
                                    <input name="label" defaultValue={editingCat?.label} required placeholder="Örn: Sanayi Tesisleri" />
                                </div>
                                <div className={styles.inputGroup}>
                                    <label>Slug (Benzersiz Kimlik - Sadece Küçük Harf & Harf)</label>
                                    <input name="id" defaultValue={editingCat?.id} required placeholder="Örn: sanayi" readOnly={!!editingCat} />
                                </div>
                                <div className={styles.modalFooter}>
                                    <button type="submit" className={styles.saveBtn}><Save size={18} /> Kaydet</button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
