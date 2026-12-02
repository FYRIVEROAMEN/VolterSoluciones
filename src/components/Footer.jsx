 import { MessageCircle, Mail, MapPin, Phone } from 'lucide-react';
import './Footer.css';

const WHATSAPP_NUMBER = '5493513717056';
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  'Hola Kevin, quiero consultar por un presupuesto o visita técnica de Volter Soluciones.'
)}`;

export default function Footer({ onNavigate }) {
  const currentYear = new Date().getFullYear();

  const handleNav = (e, target) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(target);
  };

  return (
    <footer id="contacto" className="volter-footer">
      <div className="container">
        <div className="volter-footer__grid">
          {/* Columna 1: Identidad de marca */}
          <div className="volter-footer__brand">
            <a
              href="#inicio"
              className="volter-logo"
              onClick={(e) => handleNav(e, '#inicio')}
            >
              <img
                src="/favicon-volter.png"
                alt="Volter Soluciones"
                className="volter-logo__img"
              />
              <span className="volter-logo__text">
                <strong>VOLTER</strong>
                <small>SOLUCIONES</small>
              </span>
            </a>

            <p className="volter-footer__desc">
              Instalaciones eléctricas, climatización, mantenimiento y certificaciones técnicas con
              atención segura y prolija.
            </p>
          </div>

          {/* Columna 2: Navegación interna */}
          <div className="volter-footer__col">
            <h3>Navegación</h3>
            <ul>
              <li>
                <a href="#inicio" onClick={(e) => handleNav(e, '#inicio')}>
                  Inicio
                </a>
              </li>
              <li>
                <a href="#servicios" onClick={(e) => handleNav(e, '#servicios')}>
                  Servicios
                </a>
              </li>
              <li>
                <a href="#como-trabajamos" onClick={(e) => handleNav(e, '#como-trabajamos')}>
                  Cómo trabajamos
                </a>
              </li>
              <li>
                <a href="#cobertura" onClick={(e) => handleNav(e, '#cobertura')}>
                  Cobertura
                </a>
              </li>
              <li>
                <a href="#trabajos" onClick={(e) => handleNav(e, '#trabajos')}>
                  Trabajos
                </a>
              </li>
            </ul>
          </div>

          {/* Columna 3: Contacto directo */}
          <div className="volter-footer__col">
            <h3>Contacto y atención</h3>
            <ul className="volter-footer__contact">
              <li>
                <Phone size={16} className="volter-footer__icon" />
                <a href="tel:+5493513717056">+54 9 351 371 7056</a>
              </li>
              <li>
                <Mail size={16} className="volter-footer__icon" />
                <a href="mailto:solucionesvolter@gmail.com">solucionesvolter@gmail.com</a>
              </li>
              <li>
                <MapPin size={16} className="volter-footer__icon" />
                <span>Córdoba Capital y provincia</span>
              </li>
            </ul>
          </div>

          {/* Columna 4: Consulta rápida */}
          <div className="volter-footer__col volter-footer__cta-col">
            <h3>¿Querés coordinar?</h3>
            <p>
              Escribinos por WhatsApp para consultar disponibilidad, visitas técnicas o
              presupuestos.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="volter-footer__wa-btn"
            >
              <MessageCircle size={18} />
              <span>Escribir por WhatsApp →</span>
            </a>
          </div>
        </div>

        {/* Barra inferior */}
        <div className="volter-footer__bottom">
          <p>© {currentYear} Volter Soluciones. Todos los derechos reservados.</p>
          <a
            href="/acceso-interno"
            className="volter-footer__private-link"
            onClick={(e) => handleNav(e, '/acceso-interno')}
          >
            Acceso interno
          </a>
        </div>
      </div>
    </footer>
  );
}