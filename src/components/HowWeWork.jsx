import { MessageSquare, Search, Wrench, ShieldCheck } from 'lucide-react';
import { workSteps } from '../data/volterData';
import './HowWeWork.css';

// Ícono por posición para mantener simple el arreglo de datos
const stepIcons = [MessageSquare, Search, Wrench, ShieldCheck];

export default function HowWeWork() {
  return (
    <section id="como-trabajamos" className="volter-steps">
      <div className="container">
        <div className="volter-section-head">
          <span className="volter-section-tag">PROCESO PASO A PASO</span>
          <h2>Cómo trabajamos</h2>
          <span className="volter-section-bar" aria-hidden="true" />
          <p>
            Un método claro y ordenado desde el primer mensaje hasta dejar tu instalación o equipo
            funcionando.
          </p>
        </div>

        <div className="volter-steps__grid">
          {workSteps.map((step, index) => {
            const StepIcon = stepIcons[index] || Wrench;

            return (
              <article key={step.number} className="volter-step-card">
                <div className="volter-step-card__top">
                  <span className="volter-step-card__num">{step.number}</span>
                  <span className="volter-step-card__icon" aria-hidden="true">
                    <StepIcon size={20} />
                  </span>
                </div>

                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}