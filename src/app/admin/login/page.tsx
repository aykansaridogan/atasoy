"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, ArrowRight, ShieldCheck, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import styles from './Login.module.css';

export default function AdminLoginPage() {
    const [password, setPassword] = useState('');
    const [status, setStatus] = useState('idle');
    const [error, setError] = useState('');
    const router = useRouter();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('loading');
        
        // Simulating a delay for a "premium" feel
        setTimeout(() => {
            if (password === 'ats18032026') {
                localStorage.setItem('admin_session', 'active');
                router.push('/admin');
            } else {
                setError('Geçersiz şifre, lütfen tekrar deneyin.');
                setStatus('idle');
            }
        }, 1200);
    };

    return (
        <div className={styles.loginPage}>
            {/* Background elements */}
            <div className={styles.glow} />
            <div className={styles.glow2} />

            <motion.div 
                className={styles.loginCard}
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
                <div className={styles.logoHeader}>
                    <div className={styles.iconWrapper}>
                        <ShieldCheck size={32} />
                    </div>
                </div>

                <div className={styles.cardContent}>
                    <h1>ATS Admin</h1>
                    <p>Yönetim paneline erişmek için şifrenizi girin.</p>

                    <form onSubmit={handleLogin} className={styles.form}>
                        <div className={styles.inputGroup}>
                            <Lock className={styles.inputIcon} size={20} />
                            <input 
                                type="password" 
                                placeholder="Şifrenizi Giriniz"
                                value={password}
                                onChange={(e) => {
                                    setPassword(e.target.value);
                                    setError('');
                                }}
                                required
                                className={error ? styles.inputError : ''}
                            />
                        </div>

                        {error && (
                            <motion.span 
                                className={styles.errorMsg}
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                            >
                                {error}
                            </motion.span>
                        )}

                        <button 
                            type="submit" 
                            disabled={status === 'loading'}
                            className={styles.loginBtn}
                        >
                            {status === 'loading' ? (
                                <Loader2 className={styles.spinner} />
                            ) : (
                                <>
                                    <span>Giriş Yap</span>
                                    <ArrowRight size={20} />
                                </>
                            )}
                        </button>
                    </form>
                </div>
                
                <div className={styles.cardFooter}>
                    <p>© 2026 Atasoy Teknoloji Sistemleri</p>
                </div>
            </motion.div>
        </div>
    );
}
