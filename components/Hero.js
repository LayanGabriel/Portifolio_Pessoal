"use client";

import React from "react";
import styles from '../styles/hero.module.css';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroContent}>
        <h1 className={styles.heroWelcome}>Seja Bem-Vindo</h1>
        <h2 className={styles.heroTitle}>
          Eu sou <span className={styles.heroName}>Fulano</span>,
          <br />
          Designer de <span className={styles.highlight}>UI/UX</span>
          <br />
          e <span className={styles.highlight}>Desenvolvedor</span>
        </h2>
        <div className={styles.heroButtons}>
          <a href="#projetos" className={`${styles.btn} ${styles.btnPrimary}`}>Ver Projetos</a>
          <a href="#contato" className={`${styles.btn} ${styles.btnSecondary}`}>Contatos</a>
        </div>
      </div>


      <Image
        src="/imgHero.png"
        alt="Imagem do Herói"
        width={700}
        height={600}
        className={styles.heroImage}
      />

    </section>
  );
}