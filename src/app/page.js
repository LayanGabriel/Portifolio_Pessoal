"use client";

import React from "react";
import Navbar from "../../components/navbar";
import Hero from "../../components/Hero";
import FeaturedWorks from "../../components/FeaturedWorks";
import About from "../../components/About";
import Testemonials from "../../components/Testemonials";
import ModalContato from "../../components/ModalContato";
import { useState } from "react";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <>
      <Navbar onOpenContact={openModal} />
      
      {/* Adicionando IDs para as seções para navegação âncora */}
      <section id="inicio">
        <Hero />
      </section>
      
      <section id="projetos">
        <FeaturedWorks />
      </section>
      
      <section id="depoimentos">
        <Testemonials />
      </section>
      
      <section id="sobre">
        <About />
      </section>

      <ModalContato isOpen={isModalOpen} onClose={closeModal} />
    </>
  );
}