import React, { useState, useEffect } from 'react';
import './Gallery.css';

// Importar imágenes directamente
import complejo1 from '../../assets/images/complejo/complejo1.avif';
import complejo2 from '../../assets/images/complejo/complejo2.avif';
import complejo3 from '../../assets/images/complejo/complejo3.avif';
import complejo4 from '../../assets/images/complejo/complejo4.avif';
import complejo6 from '../../assets/images/complejo/complejo6.avif';
import complejo7 from '../../assets/images/complejo/complejo7.avif';
import complejo8 from '../../assets/images/complejo/complejo8.avif';
import complejo11 from '../../assets/images/complejo/complejo11.avif';
import complejo12 from '../../assets/images/complejo/complejo12.avif';
import complejo13 from '../../assets/images/complejo/complejo13.avif';
import complejo14 from '../../assets/images/complejo/complejo14.avif';
import complejo15 from '../../assets/images/complejo/complejo15.avif';
import complejo16 from '../../assets/images/complejo/complejo16.avif';
import complejo17 from '../../assets/images/complejo/complejo17.avif';
import complejo19 from '../../assets/images/complejo/complejo19.avif';
import complejo20 from '../../assets/images/complejo/complejo20.avif';
import complejo21 from '../../assets/images/complejo/complejo21.avif';
import complejo22 from '../../assets/images/complejo/complejo22.avif';
import complejo23 from '../../assets/images/complejo/complejo23.avif';
import complejo24 from '../../assets/images/complejo/complejo24.avif';
import complejo25 from '../../assets/images/complejo/complejo25.avif';
import complejo26 from '../../assets/images/complejo/complejo26.avif';
import complejo27 from '../../assets/images/complejo/complejo27.avif';
import complejo28 from '../../assets/images/complejo/complejo28.avif';
import complejo29 from '../../assets/images/complejo/complejo29.avif';
import complejo30 from '../../assets/images/complejo/complejo30.avif';
import complejo31 from '../../assets/images/complejo/complejo31.avif';
import complejo32 from '../../assets/images/complejo/complejo32.avif';
import complejo33 from '../../assets/images/complejo/complejo33.avif';
import complejo34 from '../../assets/images/complejo/complejo34.avif';
import complejo36 from '../../assets/images/complejo/complejo36.avif';
import complejo37 from '../../assets/images/complejo/complejo37.avif';
import complejo38 from '../../assets/images/complejo/complejo38.avif';
import complejo40 from '../../assets/images/complejo/complejo40.avif';
import complejo41 from '../../assets/images/complejo/complejo41.avif';
import complejo42 from '../../assets/images/complejo/complejo42.avif';
import complejo43 from '../../assets/images/complejo/complejo43.avif';
import complejo44 from '../../assets/images/complejo/complejo44.avif';
import complejo45 from '../../assets/images/complejo/complejo45.avif';
import complejo46 from '../../assets/images/complejo/complejo46.avif';
import complejo47 from '../../assets/images/complejo/complejo47.avif';
import complejo48 from '../../assets/images/complejo/complejo48.avif';
import complejo49 from '../../assets/images/complejo/complejo49.avif';
import complejo50 from '../../assets/images/complejo/complejo50.avif';

import depto1 from '../../assets/images/complejo/depto1.avif';
import depto2 from '../../assets/images/complejo/depto2.avif';
import depto3 from '../../assets/images/complejo/depto3.avif';
import depto4 from '../../assets/images/complejo/depto4.avif';
import depto5 from '../../assets/images/complejo/depto5.avif';
import depto6 from '../../assets/images/complejo/depto6.avif';
import depto7 from '../../assets/images/complejo/depto7.avif';
import depto8 from '../../assets/images/complejo/depto8.avif';
import depto9 from '../../assets/images/complejo/depto9.avif';
import depto10 from '../../assets/images/complejo/depto10.avif';
import depto11 from '../../assets/images/complejo/depto11.avif';
import depto12 from '../../assets/images/complejo/depto12.avif';
import depto13 from '../../assets/images/complejo/depto13.avif';
import depto14 from '../../assets/images/complejo/depto14.avif';
import depto15 from '../../assets/images/complejo/depto15.avif';
import depto16 from '../../assets/images/complejo/depto16.avif';
import depto17 from '../../assets/images/complejo/depto17.avif';
import depto19 from '../../assets/images/complejo/depto19.avif';
import depto20 from '../../assets/images/complejo/depto20.avif';
import depto21 from '../../assets/images/complejo/depto21.avif';
import depto22 from '../../assets/images/complejo/depto22.avif';
import depto23 from '../../assets/images/complejo/depto23.avif';
import depto24 from '../../assets/images/complejo/depto24.avif';
import depto25 from '../../assets/images/complejo/depto25.avif';
import depto26 from '../../assets/images/complejo/depto26.avif';
import depto27 from '../../assets/images/complejo/depto27.avif';
import depto28 from '../../assets/images/complejo/depto28.avif';
import depto29 from '../../assets/images/complejo/depto29.avif';
import depto30 from '../../assets/images/complejo/depto30.avif';
import depto31 from '../../assets/images/complejo/depto31.avif';
import depto32 from '../../assets/images/complejo/depto32.avif';
import depto34 from '../../assets/images/complejo/depto34.avif';
import depto35 from '../../assets/images/complejo/depto35.avif';
import depto36 from '../../assets/images/complejo/depto36.avif';
import depto37 from '../../assets/images/complejo/depto37.avif';
import depto38 from '../../assets/images/complejo/depto38.avif';
import depto39 from '../../assets/images/complejo/depto39.avif';
import depto40 from '../../assets/images/complejo/depto40.avif';
import depto41 from '../../assets/images/complejo/depto41.avif';
import depto42 from '../../assets/images/complejo/depto42.avif';
import depto43 from '../../assets/images/complejo/depto43.avif';
import depto44 from '../../assets/images/complejo/depto44.avif';
import depto45 from '../../assets/images/complejo/depto45.avif';
import depto46 from '../../assets/images/complejo/depto46.avif';
import depto51 from '../../assets/images/complejo/depto51.avif';
import depto52 from '../../assets/images/complejo/depto52.avif';

import alrededores1 from '../../assets/images/complejo/alrededores1.avif';
import alrededores2 from '../../assets/images/complejo/alrededores2.avif';
import alrededores3 from '../../assets/images/complejo/alrededores3.avif';
import alrededores4 from '../../assets/images/complejo/alrededores4.avif';

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState('complejo');
  const [allImages, setAllImages] = useState([]);
  const [displayedImages, setDisplayedImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);
  const [visibleCount, setVisibleCount] = useState(window.innerWidth <= 768 ? 6 : 12);
  const [hasMore, setHasMore] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [showAllMobile, setShowAllMobile] = useState(false);

  // Detectar cambios en el tamaño de la pantalla
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      if (mobile && !showAllMobile) {
        setVisibleCount(6);
      } else if (!mobile && !showAllMobile) {
        setVisibleCount(12);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [showAllMobile]);

  // Categorías de imágenes
  const categories = [
    { id: 'complejo', name: 'Complejo' },
    { id: 'depto', name: 'Departamentos' },
    { id: 'alrededores', name: 'Alrededores' }
  ];

  // Cargar imágenes según la categoría seleccionada
  useEffect(() => {
    setLoading(true);
    setVisibleCount(isMobile ? 6 : 12); // Mostrar menos imágenes en móviles
    setShowAllMobile(false);
    
    // Función para obtener las imágenes de la categoría seleccionada
    const getImagesForCategory = (category) => {
      // Lista de imágenes por categoría
      const imageList = {
        complejo: [
          complejo1, complejo2, complejo3, complejo4, complejo6, complejo7, complejo8,
          complejo11, complejo12, complejo13, complejo14, complejo15, complejo16, complejo17,
          complejo19, complejo20, complejo21, complejo22, complejo23, complejo24, complejo25,
          complejo26, complejo27, complejo28, complejo29, complejo30, complejo31, complejo32,
          complejo33, complejo34, complejo36, complejo37, complejo38, complejo40, complejo41,
          complejo42, complejo43, complejo44, complejo45, complejo46, complejo47, complejo48,
          complejo49, complejo50
        ],
        depto: [
          depto1, depto2, depto3, depto4, depto5, depto6, depto7, depto8, depto9, depto10,
          depto11, depto12, depto13, depto14, depto15, depto16, depto17, depto19, depto20,
          depto21, depto22, depto23, depto24, depto25, depto26, depto27, depto28, depto29,
          depto30, depto31, depto32, depto34, depto35, depto36, depto37, depto38, depto39,
          depto40, depto41, depto42, depto43, depto44, depto45, depto46, depto51, depto52
        ],
        alrededores: [
          alrededores1, alrededores2, alrededores3, alrededores4
        ]
      };

      return imageList[category] || [];
    };

    // Obtener las imágenes para la categoría seleccionada
    const categoryImages = getImagesForCategory(activeCategory);
    
    // Formatear las imágenes para el estado
    const formattedImages = categoryImages.map(src => ({
      src,
      alt: `Imagen de ${activeCategory}`
    }));
    
    // Actualizar el estado con todas las imágenes
    setAllImages(formattedImages);
    
    // Actualizar las imágenes mostradas
    setDisplayedImages(formattedImages.slice(0, visibleCount));
    
    // Verificar si hay más imágenes para mostrar
    setHasMore(formattedImages.length > visibleCount);
    
    setLoading(false);
  }, [activeCategory, isMobile, visibleCount]);

  // Actualizar las imágenes mostradas cuando cambia visibleCount o showAllMobile
  useEffect(() => {
    if (isMobile && showAllMobile) {
      setDisplayedImages(allImages);
      setHasMore(false);
    } else {
      setDisplayedImages(allImages.slice(0, visibleCount));
      setHasMore(allImages.length > visibleCount);
    }
  }, [visibleCount, allImages, isMobile, showAllMobile]);

  // Función para cargar más imágenes
  const loadMoreImages = () => {
    if (isMobile) {
      setShowAllMobile(true);
    } else {
      setVisibleCount(prevCount => prevCount + 12);
    }
  };

  // Función para abrir la imagen en tamaño completo
  const openLightbox = (image) => {
    setSelectedImage(image);
    document.body.style.overflow = 'hidden';
  };

  // Función para cerrar la imagen en tamaño completo
  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <section className="gallery-section">
      <div className="gallery-container">
        <h2 className="gallery-title">Nuestro Complejo</h2>
        <p className="gallery-subtitle">Descubre la belleza y el confort de San Luis Aparts</p>
        
        <div className="gallery-filters">
          {categories.map(category => (
            <button 
              key={category.id}
              className={`filter-button ${activeCategory === category.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(category.id)}
            >
              {category.name}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="gallery-loading">
            <div className="loading-spinner"></div>
            <p>Cargando imágenes...</p>
          </div>
        ) : (
          <>
            <div className="gallery-grid">
              {displayedImages.map((image, index) => (
                <div 
                  key={index} 
                  className="gallery-item"
                  onClick={() => openLightbox(image)}
                >
                  <img 
                    src={image.src} 
                    alt={image.alt} 
                    loading="lazy"
                  />
                  <div className="gallery-item-overlay">
                    <span className="gallery-item-icon">+</span>
                  </div>
                </div>
              ))}
            </div>
            
            {hasMore && (
              <div className="gallery-load-more">
                <button 
                  className="load-more-button"
                  onClick={loadMoreImages}
                >
                  {isMobile ? 'Ver todas las imágenes' : 'Ver más imágenes'}
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Lightbox para ver imágenes en tamaño completo */}
      {selectedImage && (
        <div className="lightbox" onClick={closeLightbox}>
          <button className="lightbox-close" onClick={closeLightbox}>×</button>
          <img 
            src={selectedImage.src} 
            alt={selectedImage.alt} 
            className="lightbox-image"
          />
        </div>
      )}
    </section>
  );
};

export default Gallery; 