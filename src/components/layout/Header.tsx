"use client";

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowRight, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './styles/Header.module.css';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileDropdownOpen, setIsMobileDropdownOpen] = useState(false);

  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (pathname?.startsWith('/admin')) return null;

  const partnerLinks = [
    { name: 'Akınsoft', href: '/cozum-ortaklari/akinsoft' },
    { name: 'Biges', href: '/cozum-ortaklari/biges' },
    { name: 'Karel', href: '/cozum-ortaklari/karel' },
  ];

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <Image 
            src="https://www.atasoyelektronik.com.tr/wp-content/uploads/2018/01/basis-logo-light-x2-3-2.png" 
            alt="Atasoy Teknoloji" 
            width={160} 
            height={50} 
            className={styles.logoImg}
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <nav className={styles.desktopNav}>
          <ul className={styles.navLinks}>
            <li><Link href="/">Ana Sayfa</Link></li>
            <li><Link href="/kurumsal">Kurumsal</Link></li>
            <li><Link href="/hizmetler">Hizmetler</Link></li>
            
            {/* Çözüm Ortaklarımız Dropdown */}
            <li 
              className={styles.dropdownWrapper}
              onMouseEnter={() => setIsDropdownOpen(true)}
              onMouseLeave={() => setIsDropdownOpen(false)}
            >
              <span className={styles.dropdownLabel}>
                Çözüm Ortaklarımız <ChevronDown size={16} />
              </span>
              <AnimatePresence>
                {isDropdownOpen && (
                  <motion.ul 
                    className={styles.dropdownMenu}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                  >
                    {partnerLinks.map((partner) => (
                      <li key={partner.name}>
                        <Link href={partner.href}>{partner.name}</Link>
                      </li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </li>

            <li><Link href="/referanslar">Referanslar</Link></li>
            <li><Link href="/iletisim">İletişim</Link></li>
          </ul>
          <Link href="/teklif-al" className={styles.ctaBtn}>
            <span>Teklif Al</span>
            <ArrowRight size={18} />
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className={styles.mobileToggle}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`${styles.mobileMenu} ${isMobileMenuOpen ? styles.mobileOpen : ''}`}>
        <nav className={styles.mobileNav}>
          <Link href="/" onClick={() => setIsMobileMenuOpen(false)}>Ana Sayfa</Link>
          <Link href="/kurumsal" onClick={() => setIsMobileMenuOpen(false)}>Kurumsal</Link>
          <Link href="/hizmetler" onClick={() => setIsMobileMenuOpen(false)}>Hizmetler</Link>
          
          {/* Mobile Dropdown */}
          <div className={styles.mobileDropdownWrapper}>
            <button 
              className={styles.mobileDropdownBtn}
              onClick={() => setIsMobileDropdownOpen(!isMobileDropdownOpen)}
            >
              Çözüm Ortaklarımız <ChevronDown size={20} className={isMobileDropdownOpen ? 'rotate-180 transition-transform' : ''} />
            </button>
            <AnimatePresence>
              {isMobileDropdownOpen && (
                <motion.div 
                  className={styles.mobileSubMenu}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                >
                  {partnerLinks.map((partner) => (
                    <Link 
                      key={partner.name} 
                      href={partner.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {partner.name}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link href="/referanslar" onClick={() => setIsMobileMenuOpen(false)}>Referanslar</Link>
          <Link href="/iletisim" onClick={() => setIsMobileMenuOpen(false)}>İletişim</Link>
          <Link 
            href="/teklif-al" 
            className={styles.mobileCta}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Teklif Al
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
