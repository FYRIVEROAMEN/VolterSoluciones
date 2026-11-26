import { Store, Home, Building2, Wrench, Shield } from 'lucide-react';
import { referenceCases } from '../data/volterData';
import './ProjectsShowcase.css';

const caseIcons = {
  'comercios-locales': Store,
  'casas-obras': Home,
  'empresas-industria': Building2,
};

const toolBrands = ['Bremen', 'Unit', 'Bahco', 'Stanley'];
const electricalBrands = [
  'Sica',
  'Chint',
  'Conectores Wago',
  'Cintas 3M',
  'Sidia',
  'Caño PVC Genrod',
];

export default function ProjectsShowcase() {
  return (
    <section id="alcance" className="volter-projects">
      <div className="container">
        <div className="volter-projects__head">
          <span className="volter-section-tag">ALCANCE Y RESPALDO · CÓRDOBA</span>
          <h2>Casos, locales y obras</h2>
          <span className="volter-projects__bar" aria-hidden="true" />
          <p>
            Brindamos servicio en hogares, comercios, obras e industrias de Córdoba. Entre las
            experiencias realizadas figura <strong>Roca Negra</strong>, junto a trabajos en
            domicilios y espacios comerciales.
          </p>
        </div>

        <div className="volter-projects__grid">
          {referenceCases.map((item) => {
            const IconComp = caseIcons[item.id] || Store;

            return (
              <article key={item.id} className="volter-project-card">
                <div className="volter-project-card__top">
                  <span className="volter-project-card__icon" aria-hidden="true">
                    <IconComp size={18} />
                  </span>
                  <span className="volter-project-card__tag">{item.tag}</span>
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            );
          })}
        </div>

        <div className="volter-projects__brands">
          <div className="volter-projects__brand-group">
            <div className="volter-projects__brand-title">
              <Wrench size={17} />
              <h3>Herramientas de trabajo</h3>
            </div>
            <div className="volter-projects__chips">
              {toolBrands.map((brand) => (
                <span key={brand} className="volter-projects__chip">
                  {brand}
                </span>
              ))}
            </div>
          </div>

          <div className="volter-projects__brand-group">
            <div className="volter-projects__brand-title">
              <Shield size={17} />
              <h3>Productos y materiales eléctricos</h3>
            </div>
            <div className="volter-projects__chips">
              {electricalBrands.map((brand) => (
                <span key={brand} className="volter-projects__chip">
                  {brand}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}