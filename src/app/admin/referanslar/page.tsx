"use client";

import React, { useState, useEffect } from 'react';
import { Save, Sparkles, Plus, Trash2, Edit2, X } from 'lucide-react';
import styles from './ReferansManager.module.css';

export default function ReferansManager() {
    const [projects, setProjects] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [editIndex, setEditIndex] = useState<number | null>(null);

    useEffect(() => {
        fetch('/api/content')
            .then(res => res.json())
            .then(d => {
                setProjects(d.references || []);
                setLoading(false);
            });
    }, []);

    const handleSave = async (updatedProjects: any[]) => {
        setSaving(true);
        const res = await fetch('/api/content');
        const allContent = await res.json();
        allContent.references = updatedProjects;

        await fetch('/api/content', {
            method: 'POST',
            body: JSON.stringify(allContent),
            headers: { 'Content-Type': 'application/json' }
        });
        setProjects(updatedProjects);
        setSaving(false);
    };

    const addProject = () => {
        const newProject = {
            id: Date.now(),
            category: 'otel',
            title: 'Yeni Proje',
            image: '',
            location: '',
            desc: '',
            tags: [],
            sticker: ''
        };
        handleSave([...projects, newProject]);
    };

    const deleteProject = (id: number) => {
        if (!confirm('Bu projeyi silmek istediğinize emin misiniz?')) return;
        handleSave(projects.filter(p => p.id !== id));
    };

    if (loading) return <div>Yükleniyor...</div>;

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div className={styles.titleInfo}>
                    <Sparkles size={28} />
                    <div>
                        <h2>Tüm Referanslar</h2>
                        <p>Web sitesinde listelenen tüm projeleri buradan yönetebilirsiniz.</p>
                    </div>
                </div>
                <button onClick={addProject} className={styles.addBtn}>
                    <Plus size={18} /> Yeni Proje Ekle
                </button>
            </div>

            <div className={styles.grid}>
                {projects.map((proj, idx) => (
                    <div key={proj.id} className={styles.projCard}>
                        <div className={styles.projActions}>
                            <button onClick={() => deleteProject(proj.id)} className={styles.deleteBtn}>
                                <Trash2 size={16} />
                            </button>
                        </div>
                        <div className={styles.projImg}>
                            {proj.image ? (
                                <img src={proj.image} alt={proj.title} />
                            ) : (
                                <div className={styles.noImg}>Görsel Yok</div>
                            )}
                        </div>
                        <div className={styles.projContent}>
                            <input 
                                className={styles.titleInp}
                                defaultValue={proj.title} 
                                onBlur={(e) => {
                                    const updated = [...projects];
                                    updated[idx].title = e.target.value;
                                    handleSave(updated);
                                }}
                            />
                            <select 
                                className={styles.selectInp}
                                defaultValue={proj.category}
                                onChange={(e) => {
                                    const updated = [...projects];
                                    updated[idx].category = e.target.value;
                                    handleSave(updated);
                                }}
                            >
                                <option value="otel">Otel & Termal</option>
                                <option value="hastane">Sağlık & Hastane</option>
                                <option value="kamu">Kamu Kurumu</option>
                                <option value="egitim">Eğitim & Okul</option>
                                <option value="sanayi">Endüstri & Sanayi</option>
                            </select>
                            <textarea 
                                className={styles.textInp}
                                placeholder="Proje detayları..."
                                defaultValue={proj.desc}
                                onBlur={(e) => {
                                    const updated = [...projects];
                                    updated[idx].desc = e.target.value;
                                    handleSave(updated);
                                }}
                            />
                            <div className={styles.inputGroup}>
                                <label className={styles.label}>Görsel URL</label>
                                <input 
                                    defaultValue={proj.image} 
                                    onBlur={(e) => {
                                        const updated = [...projects];
                                        updated[idx].image = e.target.value;
                                        handleSave(updated);
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            
            {saving && <div className={styles.savingOverlay}>Kaydediliyor...</div>}
        </div>
    );
}
