"use client";

import React from 'react';
import Hero from "@/components/home/Hero";
import Services from "@/components/home/Services";
import Partners from "@/components/home/Partners";
import Stats from "@/components/home/Stats";
import Brands from "@/components/home/Brands";
import News from "@/components/home/News";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <Hero />
      <Services />
      <Partners />
      <Stats />
      <Brands />
      <News />
    </div>
  );
}
