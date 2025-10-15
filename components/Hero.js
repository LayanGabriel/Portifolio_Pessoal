"use client";

import React from "react";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-welcome">Seja Bem-Vindo</h1>
        <h2 className="hero-title">
          Eu sou <span className="hero-name">Fulano</span>,
          <br />
          Designer de <span className="highlight">UI/UX</span>
          <br />
          e <span className="highlight">Desenvolvedor</span>
        </h2>
        <div className="hero-buttons">
          <a href="#projetos" className="btn btn-primary">Ver Projetos</a>
          <a href="#contato" className="btn btn-secondary">Contatos</a>
        </div>
      </div>
      
      <div className="hero-image">
        {/* Adicione uma imagem aqui posteriormente */}
      </div>
    </section>
  );
}