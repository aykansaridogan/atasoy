"use client";

import React, { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { 
    LayoutDashboard, Home, Layers, Sparkles, History as HistoryIcon, 
    Users, Phone, ChevronDown, ShieldCheck, LogOut, Menu, X, Settings
} from 'lucide-react';
import styles from './AdminSidebar.module.css';

const MENU_ITEMS = [
    { name: 'Panel', icon: <LayoutDashboard size={20} />, href: '/admin' },
    { 
        name: 'Anasayfa', 
        icon: <Home size={20} />, 
        subItems: [
            { name: 'Hero Slider', href: '/admin/hero' },
            { name: 'Hizmetler (Kısa)', href: '/admin/services' },
            { name: 'Haberler', href: '/admin/news' },
            { name: 'Markalar & Stats', href: '/admin/brands' },
        ]
    },
    { name: 'Kurumsal', icon: <HistoryIcon size={20} />, href: '/admin/about' },
    { 
        name: 'Hizmetler Sayfası', 
        icon: <Layers size={20} />, 
        subItems: [
            { name: 'Giriş & Hero', href: '/admin/services-page/hero' },
            { name: 'Zayıf Akım Bölümü', href: '/admin/services-page/zayif-akim' },
            { name: 'Yazılım Bölümü', href: '/admin/services-page/yazilim' },
            { name: 'Hizmet Süreci', href: '/admin/services-page/process' },
            { name: 'Hizmet Kartları', href: '/admin/services-page/cards' },
        ]
    },
    { 
        name: 'Çözüm Ortakları', 
        icon: <Users size={20} />, 
        subItems: [
            { name: 'Akınsoft - Genel', href: '/admin/partners/akinsoft/general' },
            { name: 'Akınsoft - Vizyon', href: '/admin/partners/akinsoft/vision' },
            { name: 'Akınsoft - Çözümler', href: '/admin/partners/akinsoft/solutions' },
            { name: 'Biges - Genel', href: '/admin/partners/biges/general' },
            { name: 'Biges - Çözümler', href: '/admin/partners/biges/solutions' },
            { name: 'Biges - Güvenlik', href: '/admin/partners/biges/security' },
            { name: 'Karel - Genel', href: '/admin/partners/karel/general' },
            { name: 'Karel - İletişim', href: '/admin/partners/karel/communication' },
            { name: 'Karel - Teknik Servis', href: '/admin/partners/karel/services' },
        ]
    },
    { 
        name: 'Referanslar', 
        icon: <Sparkles size={20} />, 
        subItems: [
            { name: 'Tüm Projeler', href: '/admin/referanslar' },
            { name: 'Kategori Yönetimi', href: '/admin/referanslar/categories' },
        ]
    },
    { name: 'İletişim', icon: <Phone size={20} />, href: '/admin/contact' },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [openMenus, setOpenMenus] = useState<string[]>(['Anasayfa']);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        if (pathname === '/admin/login') return;
        const session = localStorage.getItem('admin_session');
        if (!session) router.push('/admin/login');
        else setIsAuthenticated(true);
    }, [router, pathname]);

    const toggleMenu = (name: string) => {
        setOpenMenus(prev => 
            prev.includes(name) ? prev.filter(m => m !== name) : [...prev, name]
        );
    };

    if (pathname === '/admin/login') return <>{children}</>;
    if (!isAuthenticated) return <div className={styles.loading}>Yükleniyor...</div>;

    const handleLogout = () => {
        localStorage.removeItem('admin_session');
        router.push('/admin/login');
    };

    return (
        <div className={styles.adminContainer}>
            {/* Overlay for mobile */}
            {isSidebarOpen && <div className={styles.overlay} onClick={() => setIsSidebarOpen(false)} />}

            {/* Main Sidebar */}
            <aside className={`${styles.sidebar} ${isSidebarOpen ? styles.sidebarOpen : ''}`}>
                <div className={styles.sidebarHeader}>
                    <div className={styles.logoBox}>
                        <ShieldCheck size={22} color="white" />
                    </div>
                    <span className={styles.logoText}>ATS Admin</span>
                </div>

                <nav className={styles.nav}>
                    <ul className={styles.menuList}>
                        {MENU_ITEMS.map((item) => {
                            const hasSub = item.subItems && item.subItems.length > 0;
                            const isOpen = openMenus.includes(item.name);
                            const isActive = pathname === item.href || item.subItems?.some(s => s.href === pathname);

                            return (
                                <li key={item.name} className={styles.menuItem}>
                                    {item.href ? (
                                        <Link 
                                            href={item.href} 
                                            className={`${styles.navLink} ${pathname === item.href ? styles.active : ''}`}
                                            onClick={() => setIsSidebarOpen(false)}
                                        >
                                            <span className={styles.icon}>{item.icon}</span>
                                            <span className={styles.label}>{item.name}</span>
                                        </Link>
                                    ) : (
                                        <button 
                                            className={`${styles.navLink} ${isActive ? styles.parentActive : ''}`}
                                            onClick={() => toggleMenu(item.name)}
                                        >
                                            <span className={styles.icon}>{item.icon}</span>
                                            <span className={styles.label}>{item.name}</span>
                                            <ChevronDown size={16} className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ''}`} />
                                        </button>
                                    )}

                                    {hasSub && isOpen && (
                                        <ul className={styles.subMenu}>
                                            {item.subItems.map((sub: any) => (
                                                <li key={sub.name}>
                                                    <Link 
                                                        href={sub.href} 
                                                        className={`${styles.subNavLink} ${pathname === sub.href ? styles.subActive : ''}`}
                                                        onClick={() => setIsSidebarOpen(false)}
                                                    >
                                                        {sub.name}
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </li>
                            );
                        })}
                    </ul>
                </nav>

                <div className={styles.sidebarFooter}>
                    <div className={styles.userSection}>
                        <div className={styles.avatar}>A</div>
                        <div className={styles.userInfo}>
                            <span className={styles.username}>Yönetici Paneli</span>
                            <span className={styles.role}>V.2.0 Premium</span>
                        </div>
                    </div>
                    <button onClick={handleLogout} className={styles.logoutBtn}>
                        <LogOut size={18} /> Çıkış Yap
                    </button>
                </div>
            </aside>

            {/* Mobile Header */}
            <header className={styles.mobileHeader}>
                <button onClick={() => setIsSidebarOpen(true)} className={styles.menuToggle}>
                    <Menu size={24} />
                </button>
                <span className={styles.logoText}>ATS Admin</span>
            </header>

            {/* Page Content */}
            <main className={styles.mainContent}>
                <header className={styles.contentHeader}>
                    <h1 className={styles.pageTitle}>
                        {MENU_ITEMS.find(m => m.href === pathname)?.name || 
                         MENU_ITEMS.flatMap(m => m.subItems || []).find(s => s.href === pathname)?.name || 
                         'Yönetim Paneli'}
                    </h1>
                </header>
                <div className={styles.childrenWrapper}>
                    {children}
                </div>
            </main>
        </div>
    );
}
