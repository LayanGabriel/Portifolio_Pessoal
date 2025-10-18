"use client";

import React from "react";
import styles from '../styles/featureWorks.module.css';

export default function WorkCard({ title, description }) {
  return (
    <div className={styles.workCard}>
      <div className={styles.workImage}>
        <div className={styles.imagePlaceholder}></div>
      </div>
      <div className={styles.workContent}>
        <h3 className={styles.workTitle}>{title}</h3>
        <p className={styles.workDescription}>{description}</p>
        <a href="#projeto-detalhe" className={styles.workLink}>Veja Mais</a>
      </div>
    </div>
  );
}