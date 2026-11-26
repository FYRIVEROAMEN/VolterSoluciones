import { MapPin, Clock, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { coveragePoints } from '../data/volterData';
import './CoverageTrust.css';

export default function CoverageTrust({ onConsultZone }) {
  return (
    <section id="cobertura" className="volter-coverage">
      <div className="container volter-coverage__grid">
        <div className="volter-coverage__info">
          <span className="volter-section-tag">COBERTURA Y CONFIANZA</span>
          <h2>
            Atención técnica con <span>criterio profesional</span>
          </h2>
          <p className="volter-coverage__lead">
            Trabajamos en Córdoba Capital y provincia de Córdoba con diagnóstico real, materiales
            seguros y orden en cada instalación para evitar fallas repetidas o riesgos eléctricos.
          </p>

          <ul className="volter-coverage__list">
            {coveragePoints.map((point, idx) => (
              <li key={idx}>
                <CheckCircle2 size={18} className="volter-coverage__check" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="volter-coverage__cta"
            onClick={onConsultZone}
          >
            <span>Consultar por mi zona en Córdoba</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>

        <div className="volter-coverage__cards">
          <article className="volter-trust-card">
            <span className="volter-trust-card__icon" aria-hidden="true">
              <MapPin size={20} />
            </span>
            <div>
              <h3>Zona de cobertura</h3>
              <p>
                Córdoba Capital y localidades de la provincia de Córdoba, con atención a
                domicilio, comercios, obras y plantas.
              </p>
            </div>
          </article>

          <article className="volter-trust-card">
            <span className="volter-trust-card__icon" aria-hidden="true">
              <Clock size={20} />
            </span>
            <div>
              <h3>Coordinación y urgencias</h3>
              <p>
                Turnos programados para obras y montajes, más respuesta ágil ante cortes o fallas
                críticas.
              </p>
            </div>
          </article>

          <article className="volter-trust-card">
            <span className="volter-trust-card__icon" aria-hidden="true">
              <ShieldCheck size={20} />
            </span>
            <div>
              <h3>Estándar y seguridad</h3>
              <p>
                Verificación de circuitos, protecciones térmicas, disyuntores y funcionamiento antes
                de entregar.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}