"use client";
import React from "react";
import WorkCard from "./WorkCard";
import styles from '../styles/featureWorks.module.css';

export default function FeaturedWorks() {
  const projects = [
    {
      id: 1,
      title: "Projeto de Design",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Massa amet etiam quis semper sit lacus blandit. Diam nam mi tortor feugiat nunc. Amet enim nisi ac imperdiet nisl, feugiat faucibus amet mi. Volutpat sollicitudin euismod facilisis morbi ullamcorper velit, elementum.",
      imageUrl: "/dsignInterior.png" // Caminho para sua imagem
    },
    {
      id: 2,
      title: "App Mobile",
      description: "Desenvolvimento de aplicativo mobile com foco em experiência do usuário. Interface intuitiva e design moderno para melhor engajamento.",
      imageUrl: "/projWeb.png" // Caminho para sua imagem
    },
    {
      id: 3,
      title: "Website Corporativo",
      description: "Criação de website responsivo para empresa com foco em conversão. Design clean e otimizado para SEO.",
      imageUrl: "/projetomobile.png" // Caminho para sua imagem
    }
  ];

  return (
    <section className={styles.featuredWorks}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Trabalhos em Destaque</h2>
          <a href="#todos-projetos" className={styles.seeAllLink}>Veja mais</a>
        </div>

        <div className={styles.worksGrid}>
          {projects.map((project) => (
            <WorkCard
              key={project.id}
              title={project.title}
              description={project.description}
              imageUrl={project.imageUrl}
            />
          ))}
        </div>
      </div>
    </section>
  );
}