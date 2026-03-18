'use client';

import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Instagram,
  Facebook,
  Twitter,
  Linkedin,
  ArrowRight
} from 'lucide-react';
import styles from './styles/Footer.module.css';

const Footer = () => {
  const [settings, setSettings] = useState<any>(null);
  const pathname = usePathname();

  useEffect(() => {
    fetch('/api/content')
      .then(res => res.json())
      .then(data => {
        if (data.settings) setSettings(data.settings);
      });
  }, []);

  if (pathname?.startsWith('/admin')) return null;

  const fadeInUp = {
    initial: { y: 20, opacity: 0 },
    whileInView: { y: 0, opacity: 1 },
    viewport: { once: true },
    transition: { duration: 0.5, ease: 'easeOut' }
  };

  const navLinks = [
    { name: 'Ana Sayfa', href: '/' },
    { name: 'Kurumsal', href: '/kurumsal' },
    { name: 'Hizmetler', href: '/hizmetler' },
    { name: 'Referanslar', href: '/referanslar' },
    { name: 'İletişim', href: '/iletisim' },
  ];

  const services = [
    { name: 'Güvenlik Sistemleri', href: '/hizmetler/guvenlik' },
    { name: 'Zayıf Akım Çözümleri', href: '/hizmetler/zayif-akim' },
    { name: 'Yazılım Çözümleri', href: '/hizmetler/yazilim' },
    { name: 'Telekomünikasyon', href: '/hizmetler/telekom' },
    { name: 'Teknik Destek', href: '/destek' },
  ];

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerGrid}`}>
        <motion.div
          className={styles.footerBrand}
          variants={fadeInUp}
          initial="initial"
          whileInView="whileInView"
        >
          <Link href="/" className={styles.footerLogo}>
            <Image
              src="https://www.atasoyelektronik.com.tr/wp-content/uploads/2018/01/basis-logo-light-x2-3-2.png"
              alt="Atasoy Teknoloji"
              width={160}
              height={50}
              className={styles.logoImg}
            />
          </Link>
          <p className={styles.brandDesc}>
            Güvenlik ve teknoloji çözümlerinde 20 yılı aşkın tecrübe ile kurumlara değer katmaya devam ediyoruz. Geleceği bugünden inşa ediyoruz.
          </p>
          <div className={styles.socials}>
            {[Instagram, Facebook, Twitter, Linkedin].map((Icon, idx) => (
              <a key={idx} href="#" className={styles.socialIcon}>
                <Icon size={18} />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          className={styles.footerLinks}
          variants={fadeInUp}
          initial="initial"
          whileInView="whileInView"
        >
          <h3>Hızlı Menü</h3>
          <ul>
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link href={link.href}>
                  <ArrowRight size={14} className={styles.arrowIcon} />
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          className={styles.footerLinks}
          variants={fadeInUp}
          initial="initial"
          whileInView="whileInView"
        >
          <h3>Hizmetlerimiz</h3>
          <ul>
            {services.map((service) => (
              <li key={service.name}>
                <Link href={service.href}>
                  <ArrowRight size={14} className={styles.arrowIcon} />
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          className={styles.footerContact}
          variants={fadeInUp}
          initial="initial"
          whileInView="whileInView"
        >
          <h3>İletişim Bilgileri</h3>
          <div className={styles.contactItems}>
            <div className={styles.contactItem}>
              <MapPin size={18} />
              <p>{settings?.address || 'Cumhuriyet Cad. No:123, Kütahya'}</p>
            </div>
            <div className={styles.contactItem}>
              <Phone size={18} />
              <p><a href={`tel:${settings?.phone}`}>{settings?.phone || '+90 (274) 333 0 287'}</a></p>
            </div>
            <div className={styles.contactItem}>
              <Mail size={18} />
              <p><a href={`mailto:${settings?.email}`}>{settings?.email || 'bilgi@atasoyelektronik.com.tr'}</a></p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className={styles.footerBottom}>
        <div className={`container ${styles.bottomContent}`}>
          <p>&copy; {new Date().getFullYear()} {settings?.siteTitle || 'Atasoy Teknoloji Sistemleri'}. Tüm Hakları Saklıdır.</p>
          <div className={styles.legalLinks}>
            <Link href="/gizlilik">Gizlilik</Link>
            <Link href="/kvkk">KVKK</Link>
            <Link href="/sitemap">Site Haritası</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
