"use client";
import React from "react";

export default function WorkCard({ title, description, imageUrl = "#" }) {
  return (
    <div className="work-card">
      <div className="work-image">
        <div className="image-placeholder"></div>
      </div>
      <div className="work-content">
        <h3 className="work-title">{title}</h3>
        <p className="work-description">{description}</p>
        <a href="#projeto-detalhe" className="work-link">Veja Mais</a>
      </div>
    </div>
  );
}