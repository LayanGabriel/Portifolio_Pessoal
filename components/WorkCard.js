"use client";

import React from "react";
import styles from '../styles/featureWorks.module.css';

export default function WorkCard({ title, description, imageUrl }) {
  return (
    <div className={styles.workCard}>
      <div className={styles.workContent}>
        <h3 className={styles.workTitle}>{title}</h3>
        <p className={styles.workDescription}>{description}</p>
        <a href="#projeto-detalhe" className={styles.workLink}>Veja Mais</a>
      </div>
      <div className={styles.workImage}>
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={title}
            className={styles.workImageImg}
          />
        ) : (
          <div className={styles.imagePlaceholder}></div>
        )}
      </div>
    </div>
  );
}