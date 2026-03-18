"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Save, Globe, Phone, Mail, MapPin } from 'lucide-react';
import styles from './Settings.module.css';

export default function SettingsPage() {
    const [settings, setSettings] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetch('/api/content')
            .then(res => res.json())
            .then(data => {
                setSettings(data.settings || {});
                setLoading(false);
            });
    }, []);

    const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSaving(true);
        const fd = new FormData(e.currentTarget);
        const newSettings = Object.fromEntries(fd.entries());
        
        const res = await fetch('/api/content');
        const data = await res.json();
        data.settings = newSettings;
        
        await fetch('/api/content', {
            method: 'POST',
            body: JSON.stringify(data),
            headers: { 'Content-Type': 'application/json' }
        });
        
        setSaving(false);
        alert('Ayarlar başarıyla kaydedildi!');
    };

    if (loading) return <div className={styles.loading}>Yükleniyor...</div>;

    return (
        <div className={styles.container}>
            <motion.div 
                className={styles.card}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <div className={styles.header}>
                    <h2>Genel Site Ayarları</h2>
                    <p>Web sitesindeki iletişim bilgilerini ve SEO başlıklarını buradan güncelleyebilirsiniz.</p>
                </div>

                <form className={styles.form} onSubmit={handleSave}>
                    <div className={styles.inputGroup}>
                        <label><Globe size={16} /> Site Başlığı (SEO)</label>
                        <input name="siteTitle" defaultValue={settings.siteTitle} required />
                    </div>

                    <div className={styles.grid}>
                        <div className={styles.inputGroup}>
                            <label><Phone size={16} /> Telefon Numarası</label>
                            <input name="phone" defaultValue={settings.phone} required />
                        </div>
                        <div className={styles.inputGroup}>
                            <label><Mail size={16} /> E-posta Adresi</label>
                            <input name="email" defaultValue={settings.email} required />
                        </div>
                    </div>

                    <div className={styles.inputGroup}>
                        <label><MapPin size={16} /> Açık Adres</label>
                        <textarea name="address" defaultValue={settings.address} rows={3} required />
                    </div>

                    <div className={styles.footer}>
                        <button type="submit" className={styles.saveBtn} disabled={saving}>
                            {saving ? 'Kaydediliyor...' : (
                                <>
                                    <Save size={18} />
                                    <span>Değişiklikleri Uygula</span>
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </motion.div>
        </div>
    );
}
