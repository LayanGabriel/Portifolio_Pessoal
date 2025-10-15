"use client";

import React from "react";

export default function About() {
  return (
    <section className="about-section">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <h2 className="about-title">Um pouco sobre mim</h2>
            <div className="about-paragraphs">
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
            
            <div className="divider"></div>
            
            <div className="contacts-section">
              <h3 className="contacts-title">Contatos</h3>
              <div className="contact-info">
                <div className="contact-item">
                  <span className="contact-label">Email:</span>
                  <span className="contact-value">fulano@email.com</span>
                </div>
                <div className="contact-item">
                  <span className="contact-label">Telefone:</span>
                  <span className="contact-value">(11) 99999-9999</span>
                </div>
                <div className="contact-item">
                  <span className="contact-label">Localização:</span>
                  <span className="contact-value">São Paulo, SP</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="about-image">
            <div className="image-placeholder-large">
              {/* Espaço para sua foto */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}