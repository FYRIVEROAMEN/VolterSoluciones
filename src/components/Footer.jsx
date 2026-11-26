import { MessageCircle, Mail, MapPin, Phone } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contacto" className="volter-footer">
      <div className="container">
        <div className="volter-footer__grid">
          {/* Columna 1: Identidad de marca */}
          <div className="volter-footer__brand">
            <a href="#inicio" className="volter-logo">
              <span className="volter-logo__mark">V</span>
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
                <a href="#inicio">Inicio</a>
              </li>
              <li>
                <a href="#servicios">Servicios</a>
              </li>
              <li>
                <a href="#como-trabajamos">Cómo trabajamos</a>
              </li>
              <li>
                <a href="#cobertura">Cobertura</a>
              </li>
              <li>
                <a href="#trabajos">Trabajos</a>
              </li>
            </ul>
          </div>

          {/* Columna 3: Contacto directo */}
          <div className="volter-footer__col">
            <h3>Contacto y atención</h3>
            <ul className="volter-footer__contact">
              <li>
                <Phone size={16} className="volter-footer__icon" />
                <span>+54 9 11 0000-0000</span>
              </li>
              <li>
                <Mail size={16} className="volter-footer__icon" />
                <span>contacto@voltersoluciones.com.ar</span>
              </li>
              <li>
                <MapPin size={16} className="volter-footer__icon" />
                <span>Zona de cobertura local</span>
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
              href="https://wa.me/5491100000000"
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
          <a href="#acceso-privado" className="volter-footer__private-link">
            Acceso interno
          </a>
        </div>
      </div>
    </footer>
  );
}