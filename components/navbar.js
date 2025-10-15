"use client";

import React from "react";
import { FaInstagram, FaPinterestP, FaLinkedinIn } from "react-icons/fa";


export default function Navbar() {
  return (
    <header>
            <nav className="navbar">
              <div className="logo">
                <strong>UIUX</strong> DESIGNER
              </div>
              <ul className="nav-links">
                <li><a href="#inicio">Inicio</a></li>
                <li><a href="#projetos">Projetos</a></li>
                <li><a href="#feedbacks">FeedBaks</a></li>
                <li><a href="#sobre">Sobre</a></li>
              </ul>
              <div className="social-icons">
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
            </nav>
          </header>

  );_
}