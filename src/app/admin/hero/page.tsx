"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Edit3, Save, X, Image as ImageIcon, LayoutGrid, List } from 'lucide-react';
import styles from './HeroManager.module.css';

interface Slide {
    id: number;
    badge: string;
    title: string;
    titleAccent: string;
    titleSuffix: string;
    description: string;
    image: string;
    ctaText: string;
    ctaLink: string;
    logo?: string;
    type: string;
}

export default function HeroManager() {
    const [slides, setSlides] = useState<Slide[]>([]);
    const [loading, setLoading] = useState(true);
    const [editingSlide, setEditingSlide] = useState<Slide | null>(null);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

    const fetchContent = async () => {
        setLoading(true);
        const res = await fetch('/api/content');
        const data = await res.json();
        setSlides(data.hero || []);
        setLoading(false);
    };

    useEffect(() => {
        fetchContent();
    }, []);

    const handleSave = async (updatedSlides: Slide[]) => {
        const res = await fetch('/api/content');
        const currentData = await res.json();
        const newData = { ...currentData, hero: updatedSlides };
        
        await fetch('/api/content', {
            method: 'POST',
            body: JSON.stringify(newData),
            headers: { 'Content-Type': 'application/json' }
        });
        
        setSlides(updatedSlides);
        setEditingSlide(null);
        setIsAddModalOpen(false);
    };

    const deleteSlide = (id: number) => {
        if (confirm('Bu slaytı silmek istediğinizden emin misiniz?')) {
            const nextSlides = slides.filter(s => s.id !== id);
            handleSave(nextSlides);
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.controls}>
                <div className={styles.viewToggle}>
                    <button 
                        onClick={() => setViewMode('grid')}
                        className={viewMode === 'grid' ? styles.activeView : ''}
                    >
                        <LayoutGrid size={18} />
                    </button>
                    <button 
                        onClick={() => setViewMode('list')}
                        className={viewMode === 'list' ? styles.activeView : ''}
                    >
                        <List size={18} />
                    </button>
                </div>
                <button 
                    className={styles.addBtn}
                    onClick={() => setIsAddModalOpen(true)}
                >
                    <Plus size={20} />
                    <span>Yeni Slayt Ekle</span>
                </button>
            </div>

            {loading ? (
                <div className={styles.loading}>Slaytlar yükleniyor...</div>
            ) : (
                <div className={viewMode === 'grid' ? styles.grid : styles.list}>
                    {slides.map((slide) => (
                        <motion.div 
                            key={slide.id} 
                            className={styles.card}
                            layout
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <div className={styles.cardPreview}>
                                <img src={slide.image} alt={slide.title} />
                                <div className={styles.cardBadges}>
                                    {slide.type === 'partner' && <span className={styles.partnerTag}>Partner</span>}
                                    <span className={styles.idTag}>#{slide.id}</span>
                                </div>
                            </div>
                            <div className={styles.cardInfo}>
                                <h3>{slide.title} {slide.titleAccent} {slide.titleSuffix}</h3>
                                <p>{slide.description.slice(0, 80)}...</p>
                                <div className={styles.actions}>
                                    <button 
                                        className={styles.editBtn} 
                                        onClick={() => setEditingSlide(slide)}
                                    >
                                        <Edit3 size={16} />
                                        <span>Düzenle</span>
                                    </button>
                                    <button 
                                        className={styles.deleteBtn}
                                        onClick={() => deleteSlide(slide.id)}
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}

            {/* Modal for adding/editing */}
            <AnimatePresence>
                {(isAddModalOpen || editingSlide) && (
                    <div className={styles.modalOverlay}>
                        <motion.div 
                            className={styles.modal}
                            initial={{ opacity: 0, scale: 0.9, y: 40 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 40 }}
                        >
                            <div className={styles.modalHeader}>
                                <h2>{editingSlide ? 'Slaytı Düzenle' : 'Yeni Slayt Ekle'}</h2>
                                <button 
                                    onClick={() => {
                                        setIsAddModalOpen(false);
                                        setEditingSlide(null);
                                    }}
                                >
                                    <X size={24} />
                                </button>
                            </div>
                            
                            <form 
                                className={styles.modalBody}
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    const formData = new FormData(e.currentTarget);
                                    const rawData = Object.fromEntries(formData.entries());
                                    
                                    if (editingSlide) {
                                        const updated = slides.map(s => 
                                            s.id === editingSlide.id ? { ...s, ...rawData } : s
                                        );
                                        handleSave(updated as any);
                                    } else {
                                        const newSlide = {
                                            id: Date.now(),
                                            ...rawData
                                        };
                                        handleSave([...slides, newSlide] as any);
                                    }
                                }}
                            >
                                <div className={styles.formGrid}>
                                    <div className={styles.inputGroup}>
                                        <label>Yaka Kartı (Badge)</label>
                                        <input name="badge" defaultValue={editingSlide?.badge} required />
                                    </div>
                                    <div className={styles.inputGroup}>
                                        <label>Başlık (Ana Parça)</label>
                                        <input name="title" defaultValue={editingSlide?.title} required />
                                    </div>
                                    <div className={styles.inputGroup}>
                                        <label>Vurgulu Kelime</label>
                                        <input name="titleAccent" defaultValue={editingSlide?.titleAccent} required />
                                    </div>
                                    <div className={styles.inputGroup}>
                                        <label>Başlık Uzantısı</label>
                                        <input name="titleSuffix" defaultValue={editingSlide?.titleSuffix} required />
                                    </div>
                                    <div className={styles.inputGroup + ' ' + styles.full}>
                                        <label>Açıklama</label>
                                        <textarea name="description" defaultValue={editingSlide?.description} rows={3} required />
                                    </div>
                                    <div className={styles.inputGroup}>
                                        <label>Görsel URL</label>
                                        <input name="image" defaultValue={editingSlide?.image} required />
                                    </div>
                                    <div className={styles.inputGroup}>
                                        <label>Buton Metni</label>
                                        <input name="ctaText" defaultValue={editingSlide?.ctaText} required />
                                    </div>
                                    <div className={styles.inputGroup}>
                                        <label>Buton Linki</label>
                                        <input name="ctaLink" defaultValue={editingSlide?.ctaLink} required />
                                    </div>
                                </div>
                                
                                <div className={styles.modalFooter}>
                                    <button 
                                        type="button" 
                                        className={styles.cancelBtn}
                                        onClick={() => {
                                            setIsAddModalOpen(false);
                                            setEditingSlide(null);
                                        }}
                                    >
                                        Vazgeç
                                    </button>
                                    <button type="submit" className={styles.saveBtn}>
                                        <Save size={18} />
                                        <span>{editingSlide ? 'Değişiklikleri Kaydet' : 'Slaytı Oluştur'}</span>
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
