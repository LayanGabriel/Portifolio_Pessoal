"use client";
import React from "react";
import WorkCard from "./WorkCard";

export default function FeaturedWorks() {
  const projects = [
    {
      title: "Projeto de Design",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Massa amet etiam quis semper sit lacus blandit. Diam nam mi tortor feugiat nunc. Amet enim nisi ac imperdiet nisl, feugiat faucibus amet mi. Volutpat sollicitudin euismod facilisis morbi ullamcorper velit, elementum."
    },
    {
      title: "App Mobile",
      description: "Desenvolvimento de aplicativo mobile com foco em experiência do usuário. Interface intuitiva e design moderno para melhor engajamento."
    },
    {
      title: "Website Corporativo",
      description: "Criação de website responsivo para empresa com foco em conversão. Design clean e otimizado para SEO."
    }
  ];

  return (
    <section className="featured-works">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Trabalhos em Destaque</h2>
          <a href="#todos-projetos" className="see-all-link">Veja mais</a>
        </div>
        
        <div className="works-grid">
          {projects.map((project, index) => (
            <WorkCard
              key={index}
              title={project.title}
              description={project.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}