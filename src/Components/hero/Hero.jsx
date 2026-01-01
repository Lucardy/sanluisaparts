import React, { useEffect, useState } from 'react';
import './Hero.css';

const Hero = () => {
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.src = '/assets/images/portada.avif';
    img.onload = () => {
      setImageLoaded(true);
    };
    img.onerror = () => {
      console.error('Error al cargar la imagen de fondo');
    };
  }, []);

  const handleWhatsAppClick = () => {
    const phoneNumber = '5491167480451';
    const url = `https://api.whatsapp.com/send/?phone=${phoneNumber}`;
    window.open(url, '_blank');
  };

  const scrollToGallery = () => {
    const gallerySection = document.querySelector('.gallery-section');
    if (gallerySection) {
      gallerySection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className={`hero ${imageLoaded ? 'image-loaded' : ''}`}>
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1 className="hero-title">San Luis Aparts</h1>
        <p className="hero-subtitle">Tu refugio de tranquilidad en la naturaleza</p>
        <div className="hero-buttons">
          <button onClick={scrollToGallery} className="hero-button primary">Ver Cabañas</button>
          <button onClick={handleWhatsAppClick} className="hero-button secondary">Reservar Ahora</button>
        </div>
      </div>
      <div className="hero-scroll-indicator">
        <span className="scroll-text">Descubre más</span>
        <div className="scroll-arrow"></div>
      </div>
    </section>
  );
};

export default Hero; 