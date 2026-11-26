import ServiceCards from './ServiceCards';
import { servicesData } from '../data/volterData';
import './HeroSection.css';

const HERO_BG_IMAGE =
  'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=1600&q=80';

export default function HeroSection({ onGoToQuote, onSelectService }) {
  const handleCoverageClick = (e) => {
    e.preventDefault();
    const target = document.getElementById('alcance') || document.getElementById('cobertura');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.hash = 'alcance';
    }
  };

  return (
    <section
      id="inicio"
      className="volter-hero"
      style={{ backgroundImage: `url(${HERO_BG_IMAGE})` }}
    >
      {/* Capa oscura azulada para que el texto resalte y la foto quede integrada */}
      <div className="volter-hero__overlay" />

      <div className="container volter-hero__inner">
        <div className="volter-hero__copy">
          <p className="volter-hero__eyebrow">
            ELECTRICIDAD • CLIMATIZACIÓN • MANTENIMIENTO • CÓRDOBA
          </p>

          <h1>
            Soluciones técnicas <br />
            para tu <span>tranquilidad</span>
          </h1>

          <span className="volter-hero__bar" aria-hidden="true" />

          <p className="volter-hero__subtitle">
            Instalaciones eléctricas seguras, climatización y mantenimiento en Córdoba Capital y
            provincia para hogares, comercios, obras e industrias.
          </p>

          <div className="volter-hero__actions">
            <button
              type="button"
              className="volter-btn-primary"
              onClick={onGoToQuote}
            >
              Solicitá un presupuesto →
            </button>

            <a
              href="#alcance"
              className="volter-btn-ghost"
              onClick={handleCoverageClick}
            >
              Cobertura y alcance
            </a>
          </div>
        </div>

        {/* Las 4 tarjetas principales encastradas en la base del hero */}
        <div className="volter-hero__cards">
          <ServiceCards
            services={servicesData}
            onSelectService={onSelectService}
          />
        </div>
      </div>
    </section>
  );
}