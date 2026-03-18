"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Edit3, Save, X, Calendar, User } from 'lucide-react';
import styles from './NewsManager.module.css';

interface NewsItem {
    id: number;
    category: string;
    title: string;
    date: string;
    excerpt: string;
    image: string;
}

export default function NewsManager() {
    const [news, setNews] = useState<NewsItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [editingNews, setEditingNews] = useState<NewsItem | null>(null);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);

    const fetchContent = async () => {
        setLoading(true);
        const res = await fetch('/api/content');
        const data = await res.json();
        setNews(data.news || []);
        setLoading(false);
    };

    useEffect(() => {
        fetchContent();
    }, []);

    const handleSave = async (updatedNews: NewsItem[]) => {
        const res = await fetch('/api/content');
        const currentData = await res.json();
        const newData = { ...currentData, news: updatedNews };
        
        await fetch('/api/content', {
            method: 'POST',
            body: JSON.stringify(newData),
            headers: { 'Content-Type': 'application/json' }
        });
        
        setNews(updatedNews);
        setEditingNews(null);
        setIsAddModalOpen(false);
    };

    const deleteNews = (id: number) => {
        if (confirm('Bu haberi silmek istediğinizden emin misiniz?')) {
            const nextNews = news.filter(n => n.id !== id);
            handleSave(nextNews);
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.controls}>
                <h2>Haberler & Duyurular</h2>
                <button 
                    className={styles.addBtn}
                    onClick={() => setIsAddModalOpen(true)}
                >
                    <Plus size={20} />
                    <span>Yeni Haber Ekle</span>
                </button>
            </div>

            {loading ? (
                <div className={styles.loading}>Yükleniyor...</div>
            ) : (
                <div className={styles.list}>
                    {news.map((item) => (
                        <motion.div 
                            key={item.id} 
                            className={styles.listCard}
                            layout
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                        >
                            <div className={styles.itemImg}>
                                <img src={item.image} alt={item.title} />
                            </div>
                            <div className={styles.itemInfo}>
                                <div className={styles.itemMeta}>
                                    <span className={styles.category}>{item.category}</span>
                                    <span className={styles.date}>{item.date}</span>
                                </div>
                                <h3>{item.title}</h3>
                                <p>{item.excerpt.slice(0, 100)}...</p>
                            </div>
                            <div className={styles.itemActions}>
                                <button className={styles.editBtn} onClick={() => setEditingNews(item)}>
                                    <Edit3 size={18} />
                                </button>
                                <button className={styles.deleteBtn} onClick={() => deleteNews(item.id)}>
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}

            {/* Modal */}
            <AnimatePresence>
                {(isAddModalOpen || editingNews) && (
                    <div className={styles.modalOverlay}>
                        <motion.div 
                            className={styles.modal}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                        >
                            <div className={styles.modalHeader}>
                                <h2>{editingNews ? 'Haberi Düzenle' : 'Yeni Haber Ekle'}</h2>
                                <button onClick={() => { setIsAddModalOpen(false); setEditingNews(null); }}>
                                    <X size={24} />
                                </button>
                            </div>
                            
                            <form 
                                className={styles.modalBody}
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    const formData = new FormData(e.currentTarget);
                                    const rawData = Object.fromEntries(formData.entries());
                                    
                                    if (editingNews) {
                                        const updated = news.map(n => n.id === editingNews.id ? { ...n, ...rawData } : n);
                                        handleSave(updated as any);
                                    } else {
                                        const newItem = { id: Date.now(), ...rawData };
                                        handleSave([...news, newItem] as any);
                                    }
                                }}
                            >
                                <div className={styles.formGrid}>
                                    <div className={styles.inputGroup}>
                                        <label>Kategori</label>
                                        <input name="category" defaultValue={editingNews?.category} required />
                                    </div>
                                    <div className={styles.inputGroup}>
                                        <label>Yayın Tarihi</label>
                                        <input name="date" defaultValue={editingNews?.date} placeholder="Örn: 18 Mart 2024" required />
                                    </div>
                                    <div className={styles.inputGroup + ' ' + styles.full}>
                                        <label>Haber Başlığı</label>
                                        <input name="title" defaultValue={editingNews?.title} required />
                                    </div>
                                    <div className={styles.inputGroup + ' ' + styles.full}>
                                        <label>Kısa Açıklama</label>
                                        <textarea name="excerpt" defaultValue={editingNews?.excerpt} rows={3} required />
                                    </div>
                                    <div className={styles.inputGroup + ' ' + styles.full}>
                                        <label>Görsel URL</label>
                                        <input name="image" defaultValue={editingNews?.image} required />
                                    </div>
                                </div>
                                
                                <div className={styles.modalFooter}>
                                    <button type="submit" className={styles.saveBtn}>
                                        <Save size={18} />
                                        <span>Kaydet</span>
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
