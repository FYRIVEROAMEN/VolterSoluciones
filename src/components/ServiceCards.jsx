import { Zap, Snowflake, Factory, FileCheck2, ChevronRight } from 'lucide-react';
import './ServiceCards.css';

const iconMap = {
  Zap,
  Snowflake,
  Factory,
  FileCheck2,
};

const defaultPaths = {
  electricidad: '/instalaciones-electricas',
  climatizacion: '/aire-acondicionado',
  industriales: '/servicios-industriales',
  certificaciones: '/certificaciones',
};

export default function ServiceCards({ services = [], onSelectService }) {
  const handleCardClick = (e, targetPath) => {
    e.preventDefault();

    if (onSelectService) {
      onSelectService(targetPath);
      return;
    }

    window.history.pushState({}, '', targetPath);
    window.dispatchEvent(new PopStateEvent('popstate'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="servicios" className="volter-cards-grid">
      {services.map((service) => {
        const IconComponent = iconMap[service.icon] || Zap;
        const targetPath = service.path || defaultPaths[service.id] || '/';

        return (
          <a
            key={service.id}
            href={targetPath}
            className="volter-service-card"
            onClick={(e) => handleCardClick(e, targetPath)}
          >
            {/* Foto de fondo visible con viñeta oscura suave */}
            <div
              className="volter-service-card__bg"
              style={{ backgroundImage: `url(${service.image})` }}
            />
            <div className="volter-service-card__overlay" />

            <div className="volter-service-card__content">
              <span className="volter-service-card__icon" aria-hidden="true">
                <IconComponent size={22} strokeWidth={2.1} />
              </span>

              <div className="volter-service-card__info">
                <h3>{service.title}</h3>
                <p>{service.subtitle}</p>
              </div>

              <span className="volter-service-card__arrow" aria-hidden="true">
                <ChevronRight size={15} strokeWidth={2.5} />
              </span>
            </div>
          </a>
        );
      })}
    </div>
  );
}