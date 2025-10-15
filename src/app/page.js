"use client";

import React from "react";
import Navbar from "../../components/navbar";
import Hero from "../../components/Hero";
import FeaturedWorks from "../../components/FeaturedWorks";
import About from "../../components/About";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <FeaturedWorks />
      <About />
    </>
  );
}