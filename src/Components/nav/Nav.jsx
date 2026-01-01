import React, { useState, useEffect } from 'react';
import './Nav.css';

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      if (offset > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const scrollToSection = (sectionId) => {
    const section = document.querySelector(`.${sectionId}`);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false); // Cerrar el menú móvil después de hacer clic
    }
  };

  const handleWhatsAppClick = () => {
    const phoneNumber = '5491167480451';
    const url = `https://api.whatsapp.com/send/?phone=${phoneNumber}`;
    window.open(url, '_blank');
    setIsOpen(false); // Cerrar el menú móvil después de hacer clic
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <div className="nav-brand">
          <a href="#" onClick={(e) => { e.preventDefault(); scrollToSection('hero'); }}>
            <img src="/assets/images/logo.jpg" alt="San Luis Aparts Logo" className="nav-logo" />
          </a>
        </div>

        <div className={`nav-menu ${isOpen ? 'active' : ''}`}>
          <a href="#" onClick={(e) => { e.preventDefault(); scrollToSection('hero'); }} className="nav-link">Inicio</a>
          <a href="#" onClick={(e) => { e.preventDefault(); scrollToSection('services-section'); }} className="nav-link">Servicios</a>
          <a href="#" onClick={(e) => { e.preventDefault(); scrollToSection('gallery-section'); }} className="nav-link">Galería</a>
          <a href="#" onClick={(e) => { e.preventDefault(); scrollToSection('contact-section'); }} className="nav-link">Contacto</a>
          <a href="#" onClick={(e) => { e.preventDefault(); handleWhatsAppClick(); }} className="nav-button"><span>Reservar</span></a>
        </div>

        <button className="nav-toggle" onClick={toggleMenu} aria-label="Toggle navigation">
          <span className={`hamburger ${isOpen ? 'active' : ''}`}></span>
        </button>
      </div>
    </nav>
  );
};

export default Nav; 