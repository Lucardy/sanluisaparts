import React from 'react';
import { FaPhone, FaWhatsapp, FaMapMarkerAlt, FaEnvelope, FaFacebook, FaInstagram } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
  const handleWhatsAppClick = () => {
    window.open('https://api.whatsapp.com/send/?phone=5491167480451', '_blank');
  };

  const handleFacebookClick = () => {
    window.open('https://www.facebook.com/SanLuisAparts', '_blank');
  };

  const handleInstagramClick = () => {
    window.open('https://www.instagram.com/sanluisaparts/', '_blank');
  };

  const handleEmailClick = () => {
    window.open('mailto:sanluisaparts@gmail.com', '_blank');
  };

  return (
    <section className="contact-section">
      <div className="contact-container">
        <h2 className="contact-title">Contacto</h2>
        <p className="contact-subtitle">Estamos aquí para ayudarte</p>
        
        <div className="contact-content">
          <div className="contact-info">
            <div className="contact-card">
              <div className="contact-icon">
                <FaPhone />
              </div>
              <div className="contact-details">
                <h3>Teléfono</h3>
                <p>+5491167480451</p>
              </div>
            </div>
            
            <div className="contact-card">
              <div className="contact-icon">
                <FaMapMarkerAlt />
              </div>
              <div className="contact-details">
                <h3>Dirección</h3>
                <p>Calle Los Molles N°143, Barrio Balcones de Carpintería, Carpintería, San Luis</p>
              </div>
            </div>
            
            <div className="contact-card" onClick={handleEmailClick} style={{ cursor: 'pointer' }}>
              <div className="contact-icon">
                <FaEnvelope />
              </div>
              <div className="contact-details">
                <h3>Email</h3>
                <p>sanluisaparts@gmail.com</p>
              </div>
            </div>
            
            <div className="social-links">
              <h3>Síguenos en redes sociales</h3>
              <div className="social-icons">
                <button className="social-icon facebook" onClick={handleFacebookClick}>
                  <FaFacebook />
                </button>
                <button className="social-icon instagram" onClick={handleInstagramClick}>
                  <FaInstagram />
                </button>
                <button className="social-icon whatsapp" onClick={handleWhatsAppClick}>
                  <FaWhatsapp />
                </button>
              </div>
            </div>
          </div>
          
          <div className="contact-map-container">
            <div className="contact-location">
              <h3>Ubicación</h3>
              <p>
                Estamos ubicados frente a las sierras de los Comechingones, en el exclusivo barrio Balcones de Carpintería. 
                En el hermoso pueblo llamado Carpintería Nos encontramos a sólo 6 km de Merlo y a 2,5km del centro del pueblo 
                de Carpintería, donde encontrará gran variedad de comercios gastronómicos y propuestas de turismo aventura. 
                Cuenta con almacén muy completa a 400 metros de San Luis Aparts. Y si lo desea con delivery exclusivo del 
                restaurante Caluma.
              </p>
            </div>
            
            <div className="contact-map">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3368.0922295176683!2d-64.9833949!3d-32.4166875!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95d2e5334d8e5ffb%3A0x5f2ce69f452f00b!2sSan%20Luis%20Aparts!5e0!3m2!1ses-419!2sar!4v1744658101319!5m2!1ses-419!2sar"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact; 