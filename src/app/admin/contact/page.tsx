"use client";

import React, { useState, useEffect } from 'react';
import { Save, Phone, Mail, MapPin } from 'lucide-react';
import styles from './ContactManager.module.css';

export default function ContactManager() {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetch('/api/content')
            .then(res => res.json())
            .then(d => {
                setData(d.contact || {});
                setLoading(false);
            });
    }, []);

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        const fd = new FormData(e.currentTarget as HTMLFormElement);
        const updated = {
            phone: fd.get('phone'),
            email: fd.get('email'),
            address: fd.get('address'),
            mapUrl: fd.get('mapUrl')
        };

        const res = await fetch('/api/content');
        const allContent = await res.json();
        allContent.contact = updated;

        await fetch('/api/content', {
            method: 'POST',
            body: JSON.stringify(allContent),
            headers: { 'Content-Type': 'application/json' }
        });
        setData(updated);
        setSaving(false);
    };

    if (loading) return <div>Yükleniyor...</div>;

    return (
        <div className={styles.container}>
            <form onSubmit={handleSave} className={styles.card}>
                <div className={styles.cardHeader}>
                    <Phone size={20} />
                    <h2>İletişim Bilgileri</h2>
                </div>
                <div className={styles.inputGroup}>
                    <label><Phone size={14} /> Telefon</label>
                    <input name="phone" defaultValue={data.phone} placeholder="+90 ..." />
                </div>
                <div className={styles.inputGroup}>
                    <label><Mail size={14} /> E-Posta</label>
                    <input name="email" defaultValue={data.email} placeholder="mail@example.com" />
                </div>
                <div className={styles.inputGroup}>
                    <label><MapPin size={14} /> Adres</label>
                    <textarea name="address" defaultValue={data.address} rows={3} />
                </div>
                <div className={styles.inputGroup}>
                    <label>Harita Embed Linki (iframe src)</label>
                    <input name="mapUrl" defaultValue={data.mapUrl} />
                </div>
                <button type="submit" className={styles.saveBtn} disabled={saving}>
                    <Save size={18} /> {saving ? 'Kaydediliyor...' : 'Değişiklikleri Kaydet'}
                </button>
            </form>
        </div>
    );
}
