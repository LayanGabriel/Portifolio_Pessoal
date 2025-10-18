"use client";

import React from "react";
import { FaInstagram, FaPinterestP, FaLinkedinIn } from "react-icons/fa";
import styles from '../styles/navBar.module.css';
import { useState, useEffect } from "react";

export default function Navbar({ onOpenContact }) {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      const offsetTop = targetElement.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    const controlNavbar = () => {
      const currentScrollY = window.scrollY;

      // Mostrar navbar quando scrollar para cima, esconder quando scrollar para baixo
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', controlNavbar);
    return () => window.removeEventListener('scroll', controlNavbar);
  }, [lastScrollY]);

  return (
    <header className={`${styles.header} ${isVisible ? styles.visible : styles.hidden}`}>
      <nav className={styles.navbar}>
        <div className={styles.logo}>
          <strong>UIUX</strong> DESIGNER
        </div>

        <ul className={styles.navLinks}>
          <li>
            <a
              href="#inicio"
              onClick={(e) => handleNavClick(e, 'inicio')}
            >
              Inicio
            </a>
          </li>
          <li>
            <a
              href="#projetos"
              onClick={(e) => handleNavClick(e, 'projetos')}
            >
              Projetos
            </a>
          </li>
          <li>
            <a
              href="#depoimentos"
              onClick={(e) => handleNavClick(e, 'depoimentos')}
            >
              Depoimentos
            </a>
          </li>
          <li>
            <a
              href="#sobre"
              onClick={(e) => handleNavClick(e, 'sobre')}
            >
              Sobre
            </a>
          </li>
        </ul>

        <div className={styles.navActions}>
          <button
            className={styles.contactButton}
            onClick={onOpenContact}
          >
            Contato
          </button>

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
      </nav>
    </header>
  );
}