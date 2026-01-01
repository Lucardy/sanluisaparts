import React, { useState } from 'react';
import { 
  Television, 
  WifiHigh, 
  FilmReel,
  Snowflake, 
  Bed, 
  Couch, 
  UserCircle,
  Wind,
  Pill,
  Moon,
  CookingPot,
  BowlFood,
  DeviceMobile,
  Bridge,
  Car,
  Fire,
  SwimmingPool,
  Tree
} from '@phosphor-icons/react';
import './Services.css';

const Services = () => {
  const [activeCategory, setActiveCategory] = useState('Entretenimiento');

  const services = [
    {
      category: "Entretenimiento",
      icon: <FilmReel size={32} weight="duotone" />,
      description: "Disfruta de entretenimiento de alta calidad durante tu estadía",
      items: [
        { icon: <Television size={24} weight="duotone" />, name: "Smart TV" },
        { icon: <FilmReel size={24} weight="duotone" />, name: "Netflix" },
        { icon: <WifiHigh size={24} weight="duotone" />, name: "Wifi" }
      ]
    },
    {
      category: "Comodidad",
      icon: <Couch size={32} weight="duotone" />,
      description: "Espacios diseñados para tu máximo confort y bienestar",
      items: [
        { icon: <Snowflake size={24} weight="duotone" />, name: "Ambiente Climatizado" },
        { icon: <Bed size={24} weight="duotone" />, name: "Habitación individual con sommier de 2 plazas" },
        { icon: <Couch size={24} weight="duotone" />, name: "Estar comedor con 2 camas de 1 plaza" },
        { icon: <UserCircle size={24} weight="duotone" />, name: "Espejo de cuerpo entero" },
        { icon: <Wind size={24} weight="duotone" />, name: "Ventilador" }
      ]
    },
    {
      category: "Ropa de Cama",
      icon: <Pill size={32} weight="duotone" />,
      description: "Ropa de cama de alta calidad para un descanso perfecto",
      items: [
        { icon: <Pill size={24} weight="duotone" />, name: "Ropa blanca: sábanas, toallas, toallones" },
        { icon: <Bed size={24} weight="duotone" />, name: "Abrigo de cama" },
        { icon: <Moon size={24} weight="duotone" />, name: "Cortinas Black Out" }
      ]
    },
    {
      category: "Cocina",
      icon: <CookingPot size={32} weight="duotone" />,
      description: "Cocina completamente equipada para preparar tus comidas",
      items: [
        { icon: <CookingPot size={24} weight="duotone" />, name: "Anafe eléctrico doble hornalla" },
        { icon: <BowlFood size={24} weight="duotone" />, name: "Cocina con vajilla completa" },
        { icon: <DeviceMobile size={24} weight="duotone" />, name: "Microondas" },
        { icon: <Bridge size={24} weight="duotone" />, name: "Amplia heladera frigobar" }
      ]
    },
    {
      category: "Áreas Comunes",
      icon: <SwimmingPool size={32} weight="duotone" />,
      description: "Espacios compartidos para disfrutar al máximo tu estadía",
      items: [
        { icon: <Car size={24} weight="duotone" />, name: "Estacionamiento cubierto compartido" },
        { icon: <Fire size={24} weight="duotone" />, name: "Sector de parrillas con accesorios" },
        { icon: <SwimmingPool size={24} weight="duotone" />, name: "Amplia piscina" },
        { icon: <Tree size={24} weight="duotone" />, name: "Parrillas con accesorios y quincho" }
      ]
    }
  ];

  const activeService = services.find(service => service.category === activeCategory);

  return (
    <section className="services-section">
      <div className="services-container">
        <div className="services-header">
          <h2 className="services-title">Nuestros Servicios</h2>
          <div className="services-description-container">
            <p className="services-description">
              En San Luis Aparts ofrecemos tranquilidad, intimidad, confort, seguridad, relax, 
              armonía con la naturaleza y unas vistas maravillosas de las sierras y el valle. 
              Viví la experiencia de amanecer en San Luis Aparts y contemplar el canto de las aves. 
              Nuestros Aparts son Exclusivos. Ideales para unas merecidas vacaciones o una escapada 
              reparadora, donde disfrutarás de la tranquilidad y el microclima tan necesario para 
              sentirte saludable.
            </p>
            <p className="services-description">
              Todos los ambientes son confortables con delicados y modernos detalles de decoración, 
              todos los colchones son nuevos y de alta densidad. Vistas panorámicas a 360°, de las 
              sierras y el valle, sin ningún tipo de intervención visual entre los mismos; Amplia 
              piscina de temporada. Amplio solárium con reposeras.
            </p>
          </div>
        </div>

        <div className="services-content">
          <div className="services-categories">
            {services.map((category) => (
              <div 
                key={category.category}
                className={`category-card ${activeCategory === category.category ? 'active' : ''}`}
                onClick={() => setActiveCategory(category.category)}
              >
                <div className="category-icon">{category.icon}</div>
                <h3 className="category-name">{category.category}</h3>
              </div>
            ))}
          </div>

          <div className="services-details">
            <div className="service-details-header">
              <h3 className="service-details-title">{activeService.category}</h3>
              <p className="service-details-description">{activeService.description}</p>
            </div>
            <ul className="service-details-list">
              {activeService.items.map((item, index) => (
                <li key={index} className="service-details-item">
                  <span className="service-details-icon">{item.icon}</span>
                  <span className="service-details-name">{item.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services; 