"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Edit3, Save, X, Activity, Sparkles } from 'lucide-react';
import styles from './Managers.module.css';

interface Brand { id: number; name: string; logo: string; }
interface Stat { id: number; num: string; label: string; }

export default function BrandsAndStats() {
    const [brands, setBrands] = useState<Brand[]>([]);
    const [stats, setStats] = useState<Stat[]>([]);
    const [loading, setLoading] = useState(true);
    const [editingBrand, setEditingBrand] = useState<Brand | null>(null);
    const [editingStat, setEditingStat] = useState<Stat | null>(null);
    const [isAddBrandOpen, setIsAddBrandOpen] = useState(false);
    const [isAddStatOpen, setIsAddStatOpen] = useState(false);

    const fetchContent = async () => {
        setLoading(true);
        const res = await fetch('/api/content');
        const data = await res.json();
        setBrands(data.brands || []);
        setStats(data.stats || []);
        setLoading(false);
    };

    useEffect(() => { fetchContent(); }, []);

    const saveContent = async (key: string, items: any[]) => {
        const res = await fetch('/api/content');
        const data = await res.json();
        data[key] = items;
        await fetch('/api/content', {
            method: 'POST',
            body: JSON.stringify(data),
            headers: { 'Content-Type': 'application/json' }
        });
        fetchContent();
        setEditingBrand(null);
        setEditingStat(null);
        setIsAddBrandOpen(false);
        setIsAddStatOpen(false);
    };

    return (
        <div className={styles.container}>
            <section className={styles.section}>
                <div className={styles.header}>
                    <div className={styles.headerTitle}>
                        <Sparkles className="text-blue-500" />
                        <h2>Partner Markalar</h2>
                    </div>
                    <button className={styles.addBtn} onClick={() => setIsAddBrandOpen(true)}>
                        <Plus size={18} />
                        <span>Ekle</span>
                    </button>
                </div>
                <div className={styles.grid}>
                    {brands.map(brand => (
                        <div key={brand.id} className={styles.card}>
                            <img src={brand.logo} alt={brand.name} />
                            <div className={styles.cardActions}>
                                <button onClick={() => setEditingBrand(brand)}><Edit3 size={14} /></button>
                                <button className={styles.del} onClick={() => saveContent('brands', brands.filter(b=>b.id!==brand.id))}><Trash2 size={14} /></button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className={styles.section}>
                <div className={styles.header}>
                    <div className={styles.headerTitle}>
                        <Activity className="text-blue-500" />
                        <h2>Başarı İstatistikleri</h2>
                    </div>
                    <button className={styles.addBtn} onClick={() => setIsAddStatOpen(true)}>
                        <Plus size={18} />
                        <span>Ekle</span>
                    </button>
                </div>
                <div className={styles.statsList}>
                    {stats.map(stat => (
                        <div key={stat.id} className={styles.statItem}>
                            <div className={styles.statMain}>
                                <span className={styles.statNum}>{stat.num}</span>
                                <span className={styles.statLabel}>{stat.label}</span>
                            </div>
                            <div className={styles.itemActions}>
                                <button onClick={() => setEditingStat(stat)}><Edit3 size={16} /></button>
                                <button className={styles.del} onClick={() => saveContent('stats', stats.filter(s=>s.id!==stat.id))}><Trash2 size={16} /></button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Modals for Brands and Stats omitted for brevity or integrated if needed */}
            <AnimatePresence>
                {(isAddBrandOpen || editingBrand) && (
                    <div className={styles.modalOverlay}>
                        <motion.div className={styles.modal} initial={{opacity:0, scale:0.95}} animate={{opacity:1, scale:1}}>
                            <div className={styles.modalHeader}>
                                <h3>{editingBrand ? 'Markayı Düzenle' : 'Yeni Marka'}</h3>
                                <button onClick={()=>{setIsAddBrandOpen(false); setEditingBrand(null)}}><X size={20}/></button>
                            </div>
                            <form className={styles.modalBody} onSubmit={(e)=>{
                                e.preventDefault();
                                const fd = new FormData(e.currentTarget);
                                const item = { id: editingBrand?.id || Date.now(), name: fd.get('name'), logo: fd.get('logo') };
                                saveContent('brands', editingBrand ? brands.map(b=>b.id===item.id?item:b as any) : [...brands, item] as any);
                            }}>
                                <div className={styles.inputGroup}><label>Marka Adı</label><input name="name" defaultValue={editingBrand?.name} required /></div>
                                <div className={styles.inputGroup}><label>Logo URL</label><input name="logo" defaultValue={editingBrand?.logo} required /></div>
                                <button type="submit" className={styles.saveBtn}><Save size={18}/> Kaydet</button>
                            </form>
                        </motion.div>
                    </div>
                )}
                {(isAddStatOpen || editingStat) && (
                    <div className={styles.modalOverlay}>
                        <motion.div className={styles.modal} initial={{opacity:0, scale:0.95}} animate={{opacity:1, scale:1}}>
                            <div className={styles.modalHeader}>
                                <h3>{editingStat ? 'İstatistiği Düzenle' : 'Yeni İstatistik'}</h3>
                                <button onClick={()=>{setIsAddStatOpen(false); setEditingStat(null)}}><X size={20}/></button>
                            </div>
                            <form className={styles.modalBody} onSubmit={(e)=>{
                                e.preventDefault();
                                const fd = new FormData(e.currentTarget);
                                const item = { id: editingStat?.id || Date.now(), num: fd.get('num'), label: fd.get('label') };
                                saveContent('stats', editingStat ? stats.map(s=>s.id===item.id?item:s as any) : [...stats, item] as any);
                            }}>
                                <div className={styles.inputGroup}><label>Rakam / Değer</label><input name="num" defaultValue={editingStat?.num} required /></div>
                                <div className={styles.inputGroup}><label>Açıklama</label><input name="label" defaultValue={editingStat?.label} required /></div>
                                <button type="submit" className={styles.saveBtn}><Save size={18}/> Kaydet</button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
