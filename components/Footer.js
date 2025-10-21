'use client';

import React from "react";
import styles from '../styles/footer.module.css';
import { FaInstagram, FaPinterestP, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>

                {/* Logo à esquerda */}
                <div className={styles.left}>
                    <div className={styles.logo}>
                        <strong>UIUX</strong> DESIGNER
                    </div>
                </div>

                {/* Copyright centralizado */}
                <div className={styles.center}>
                    <span>Copyright © 2025</span>
                </div>

                {/* Redes sociais à direita */}
                <div className={styles.right}>
                    <div className={styles.socialIcons}>
                        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                            <FaInstagram />
                        </a>
                        <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer">
                            <FaPinterestP />
                        </a>
                        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                            <FaLinkedinIn />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}