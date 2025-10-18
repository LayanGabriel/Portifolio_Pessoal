"use client";

import React, { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import styles from '../styles/testemonials.module.css';

const Testimonials = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ 
    loop: true,
    align: 'start',
    slidesToScroll: 2
  }, [Autoplay({ delay: 4000 })]);

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState([]);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const scrollTo = useCallback((index) => {
    if (emblaApi) emblaApi.scrollTo(index);
  }, [emblaApi]);

  const onInit = useCallback((emblaApi) => {
    setScrollSnaps(emblaApi.scrollSnapList());
  }, []);

  const onSelect = useCallback((emblaApi) => {
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, []);

  useEffect(() => {
    if (!emblaApi) return;

    onInit(emblaApi);
    onSelect(emblaApi);
    emblaApi.on('reInit', onInit);
    emblaApi.on('reInit', onSelect);
    emblaApi.on('select', onSelect);
  }, [emblaApi, onInit, onSelect]);

  const testimonials = [
    {
      id: 1,
      text: "Fiquei um pouco decepcionado ao perceber que meu trabalho não me levaria a nenhuma nova direção criativa em design. Felizmente, encontrei Fulano e sua criatividade que vai além, provando ser exatamente o que eu precisava.",
      author: "Fulano Design"
    },
    {
      id: 2,
      text: "Fiquei um pouco decepcionado ao perceber que meu trabalho não me levaria a nenhuma nova direção criativa em design. Felizmente, encontrei Fulano e sua criatividade que vai além, provando ser exatamente o que eu precisava.",
      author: "Fulano Design"
    },
    {
      id: 3,
      text: "O trabalho foi excepcional! Superou todas as minhas expectativas e entregou resultados incríveis que transformaram meu negócio. A atenção aos detalhes e a criatividade aplicada foram impressionantes.",
      author: "Ciclano Silva"
    },
    {
      id: 4,
      text: "Profissional extremamente talentoso e dedicado. Recomendo para todos que buscam qualidade e criatividade em seus projetos de design e desenvolvimento.",
      author: "Beltrano Santos"
    },
    {
      id: 5,
      text: "Entregou um projeto além do esperado, com atenção aos detalhes e prazos cumpridos rigorosamente. A comunicação foi excelente durante todo o processo.",
      author: "Empresa XYZ"
    },
    {
      id: 6,
      text: "Transformou completamente nossa presença digital com designs inovadores e funcionais. O resultado superou todas as nossas expectativas.",
      author: "Startup ABC"
    }
  ];

  return (
    <section className={styles.testimonialsSection}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Depoimentos</h2>
        <p className={styles.sectionSubtitle}>Alguns depoimentos dos meus clientes.</p>

        <div className={styles.carouselContainer}>
          <button 
            className={styles.navButton} 
            onClick={scrollPrev}
            aria-label="Depoimentos anteriores"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          <div className={styles.carouselViewport} ref={emblaRef}>
            <div className={styles.carouselContainerInner}>
              {testimonials.map((testimonial) => (
                <div className={styles.carouselSlide} key={testimonial.id}>
                  <div className={styles.testimonialCard}>
                    <div className={styles.quoteIcon}>"</div>
                    <p className={styles.testimonialText}>{testimonial.text}</p>
                    <div className={styles.testimonialAuthor}>{testimonial.author}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button 
            className={styles.navButton} 
            onClick={scrollNext}
            aria-label="Próximos depoimentos"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        <div className={styles.dots}>
          {scrollSnaps.map((_, index) => (
            <button
              key={index}
              className={`${styles.dot} ${index === selectedIndex ? styles.dotActive : ''}`}
              onClick={() => scrollTo(index)}
              aria-label={`Ir para depoimento ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;