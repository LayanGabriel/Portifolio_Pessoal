"use client";

import React from "react";
import styles from '../styles/about.module.css';

export default function About() {
  return (
    <section className={styles.aboutSection}>
      <div className={styles.container}>
        <div className={styles.aboutContent}>
          <div className={styles.aboutText}>
            <h2 className={styles.aboutTitle}>Um pouco sobre mim</h2>
            <div className={styles.aboutParagraphs}>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque ipsum,  
                scelerisque proin consequat tristique tortor, amet nullam. Eu purus  
                blandit luctus faucibus justo venenatis a. Auctor vitae sed arcu curabitur  
                tincidunt nibh. Lacinia ornare magnis amet blandit nisl urna tincidunt  
                eget. Uma sed etiam auctor ut netus sed sed. Gravida habitant eu gravida  
                id neque, facilisis.
              </p>
              <p>
                Neque lectus elit massa acnean turpis quam aliquet.Lorem ipsum dolor  
                sit amet, consectetur adipiscing elit. Quisque ipsum, scelerisque proin  
                consequat tristique tortor, amet nullam. Eu purus blandit luctus faucibus  
                justo venenatis a.
              </p>
            </div>
          </div>
          
          <div className={styles.aboutImage}>
            <div className={styles.imagePlaceholderLarge}>
              {/* Espaço para sua foto */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}