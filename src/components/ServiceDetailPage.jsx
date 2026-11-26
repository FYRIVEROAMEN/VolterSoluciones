import { ArrowLeft, CheckCircle2, MessageCircle } from 'lucide-react';
import { servicesData } from '../data/volterData';
import './ServiceDetailPage.css';

export default function ServiceDetailPage({ service, onNavigate }) {
  if (!service) return null;

  const waHref = `https://wa.me/5491100000000?text=${encodeURIComponent(service.whatsappText)}`;

  return (
    <section className="volter-service-page">
      <div className="container">
        <button
          type="button"
          className="volter-service-page__back"
          onClick={() => onNavigate('/')}
        >
          <ArrowLeft size={16} />
          <span>Volver al inicio</span>
        </button>

        <div className="volter-service-page__hero">
          <div className="volter-service-page__info">
            <span className="volter-section-tag">SERVICIO ESPECIALIZADO</span>
            <h1>{service.title}</h1>
            <p className="volter-service-page__subtitle">{service.subtitle}</p>

            <div className="volter-service-page__price-box">
              <span className="volter-service-page__price-label">Tarifa orientativa</span>
              <strong className="volter-service-page__price">{service.priceFrom}</strong>
              <small>*Valor de referencia sujeto a relevamiento y alcance del trabajo.</small>
            </div>

            <p className="volter-service-page__desc">{service.summary}</p>

            <ul className="volter-service-page__list">
              {service.includes.map((item, idx) => (
                <li key={idx}>
                  <CheckCircle2 size={18} className="volter-service-page__check" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="volter-service-page__actions">
              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                className="volter-service-page__wa"
              >
                <MessageCircle size={18} />
                <span>Pedir presupuesto por WhatsApp →</span>
              </a>
            </div>
          </div>

          <div className="volter-service-page__media">
            <img src={service.image} alt={service.title} />
          </div>
        </div>

        {/* Cambio rápido entre los 4 servicios */}
        <div className="volter-service-page__switch">
          <span>Otros servicios:</span>
          <div className="volter-service-page__tabs">
            {servicesData.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`volter-service-tab ${item.id === service.id ? 'is-active' : ''}`}
                onClick={() => onNavigate(item.path)}
              >
                {item.title}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}