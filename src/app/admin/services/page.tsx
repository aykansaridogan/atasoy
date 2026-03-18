"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Edit3, Save, X, LayoutGrid, List } from 'lucide-react';
import styles from './ServicesManager.module.css';

interface Service {
    id: number;
    title: string;
    desc: string;
    link: string;
    image: string;
}

export default function ServicesManager() {
    const [services, setServices] = useState<Service[]>([]);
    const [loading, setLoading] = useState(true);
    const [editingService, setEditingService] = useState<Service | null>(null);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

    const fetchContent = async () => {
        setLoading(true);
        const res = await fetch('/api/content');
        const data = await res.json();
        setServices(data.services || []);
        setLoading(false);
    };

    useEffect(() => {
        fetchContent();
    }, []);

    const handleSave = async (updatedServices: Service[]) => {
        const res = await fetch('/api/content');
        const currentData = await res.json();
        const newData = { ...currentData, services: updatedServices };
        
        await fetch('/api/content', {
            method: 'POST',
            body: JSON.stringify(newData),
            headers: { 'Content-Type': 'application/json' }
        });
        
        setServices(updatedServices);
        setEditingService(null);
        setIsAddModalOpen(false);
    };

    const deleteService = (id: number) => {
        if (confirm('Bu hizmeti silmek istediğinizden emin misiniz?')) {
            const nextServices = services.filter(s => s.id !== id);
            handleSave(nextServices);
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
                    <span>Yeni Hizmet Ekle</span>
                </button>
            </div>

            {loading ? (
                <div className={styles.loading}>Hizmetler yükleniyor...</div>
            ) : (
                <div className={viewMode === 'grid' ? styles.grid : styles.list}>
                    {services.map((service) => (
                        <motion.div 
                            key={service.id} 
                            className={styles.card}
                            layout
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <div className={styles.cardPreview}>
                                <img src={service.image} alt={service.title} />
                                <div className={styles.cardBadges}>
                                    <span className={styles.idTag}>#{service.id}</span>
                                </div>
                            </div>
                            <div className={styles.cardInfo}>
                                <h3>{service.title}</h3>
                                <p>{service.desc.slice(0, 100)}...</p>
                                <div className={styles.actions}>
                                    <button 
                                        className={styles.editBtn} 
                                        onClick={() => setEditingService(service)}
                                    >
                                        <Edit3 size={16} />
                                        <span>Düzenle</span>
                                    </button>
                                    <button 
                                        className={styles.deleteBtn}
                                        onClick={() => deleteService(service.id)}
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
                {(isAddModalOpen || editingService) && (
                    <div className={styles.modalOverlay}>
                        <motion.div 
                            className={styles.modal}
                            initial={{ opacity: 0, scale: 0.9, y: 40 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 40 }}
                        >
                            <div className={styles.modalHeader}>
                                <h2>{editingService ? 'Hizmeti Düzenle' : 'Yeni Hizmet Ekle'}</h2>
                                <button 
                                    onClick={() => {
                                        setIsAddModalOpen(false);
                                        setEditingService(null);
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
                                    
                                    if (editingService) {
                                        const updated = services.map(s => 
                                            s.id === editingService.id ? { ...s, ...rawData } : s
                                        );
                                        handleSave(updated as any);
                                    } else {
                                        const newService = {
                                            id: Date.now(),
                                            ...rawData
                                        };
                                        handleSave([...services, newService] as any);
                                    }
                                }}
                            >
                                <div className={styles.formGrid}>
                                    <div className={styles.inputGroup + ' ' + styles.full}>
                                        <label>Hizmet Başlığı</label>
                                        <input name="title" defaultValue={editingService?.title} required />
                                    </div>
                                    <div className={styles.inputGroup + ' ' + styles.full}>
                                        <label>Açıklama</label>
                                        <textarea name="desc" defaultValue={editingService?.desc} rows={3} required />
                                    </div>
                                    <div className={styles.inputGroup}>
                                        <label>Hizmet Linki</label>
                                        <input name="link" defaultValue={editingService?.link} required />
                                    </div>
                                    <div className={styles.inputGroup}>
                                        <label>Görsel URL</label>
                                        <input name="image" defaultValue={editingService?.image} required />
                                    </div>
                                </div>
                                
                                <div className={styles.modalFooter}>
                                    <button 
                                        type="button" 
                                        className={styles.cancelBtn}
                                        onClick={() => {
                                            setIsAddModalOpen(false);
                                            setEditingService(null);
                                        }}
                                    >
                                        Vazgeç
                                    </button>
                                    <button type="submit" className={styles.saveBtn}>
                                        <Save size={18} />
                                        <span>{editingService ? 'Değişiklikleri Kaydet' : 'Hizmeti Oluştur'}</span>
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
