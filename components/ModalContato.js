"use client";

import React from "react";
import { FaInstagram, FaPinterestP, FaLinkedinIn, FaTimes, FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";
import styles from '../styles/modal.module.css';

export default function ModalContato({ isOpen, onClose }) {
  if (!isOpen) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className={styles.modalOverlay} onClick={handleBackdropClick}>
      <div className={styles.modalContent}>
        <button className={styles.closeButton} onClick={onClose}>
          <FaTimes />
        </button>
        
        <h2 className={styles.modalTitle}>Entre em Contato</h2>
        
        <div className={styles.contactInfo}>
          <div className={styles.contactItem}>
            <div className={styles.contactIcon}>
              <FaEnvelope />
            </div>
            <div className={styles.contactDetails}>
              <h3>Email</h3>
              <p>fulano@email.com</p>
              <a href="mailto:fulano@email.com" className={styles.contactLink}>
                Enviar email
              </a>
            </div>
          </div>

          <div className={styles.contactItem}>
            <div className={styles.contactIcon}>
              <FaPhone />
            </div>
            <div className={styles.contactDetails}>
              <h3>Telefone</h3>
              <p>(11) 99999-9999</p>
              <a href="tel:+5511999999999" className={styles.contactLink}>
                Ligar agora
              </a>
            </div>
          </div>

          <div className={styles.contactItem}>
            <div className={styles.contactIcon}>
              <FaMapMarkerAlt />
            </div>
            <div className={styles.contactDetails}>
              <h3>Localização</h3>
              <p>São Paulo, SP</p>
              <a 
                href="https://maps.google.com/?q=São+Paulo,SP" 
                target="_blank" 
                rel="noopener noreferrer"
                className={styles.contactLink}
              >
                Ver no mapa
              </a>
            </div>
          </div>
        </div>

        <div className={styles.socialSection}>
          <h3 className={styles.socialTitle}>Redes Sociais</h3>
          <div className={styles.socialIcons}>
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className={styles.socialLink}
            >
              <FaInstagram />
              <span>Instagram</span>
            </a>
            <a 
              href="https://pinterest.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className={styles.socialLink}
            >
              <FaPinterestP />
              <span>Pinterest</span>
            </a>
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className={styles.socialLink}
            >
              <FaLinkedinIn />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        <div className={styles.contactForm}>
          <h3 className={styles.formTitle}>Ou envie uma mensagem</h3>
          <form className={styles.form}>
            <div className={styles.formGroup}>
              <input 
                type="text" 
                placeholder="Seu nome"
                className={styles.formInput}
              />
            </div>
            <div className={styles.formGroup}>
              <input 
                type="email" 
                placeholder="Seu email"
                className={styles.formInput}
              />
            </div>
            <div className={styles.formGroup}>
              <textarea 
                placeholder="Sua mensagem"
                rows="4"
                className={styles.formTextarea}
              ></textarea>
            </div>
            <button type="submit" className={styles.submitButton}>
              Enviar Mensagem
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}