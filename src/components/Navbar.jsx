import { useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { servicesData } from '../data/volterData';
import './Navbar.css';

export default function Navbar({ onNavigate }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const go = (path) => {
    setDropdownOpen(false);
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header className="volter-navbar">
      <div className="container volter-navbar__inner">
        <a
          href="/"
          className="volter-brand"
          onClick={(e) => {
            e.preventDefault();
            go('/');
          }}
        >
          <img
            src="/favicon-volter.png"
            alt="Volter Soluciones"
            className="volter-brand__logo"
          />
          <span className="volter-brand__text">
            <strong>VOLTER</strong>
            <small>SOLUCIONES</small>
          </span>
        </a>

        <nav className={`volter-nav ${mobileOpen ? 'is-open' : ''}`}>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              go('/');
            }}
          >
            Inicio
          </a>

          <div className="volter-dropdown">
            <button
              type="button"
              className="volter-dropdown__trigger"
              aria-expanded={dropdownOpen}
              onClick={() => setDropdownOpen((prev) => !prev)}
            >
              <span>Servicios</span>
              <ChevronDown
                size={15}
                className={dropdownOpen ? 'is-rotated' : ''}
              />
            </button>

            {dropdownOpen && (
              <div className="volter-dropdown__menu" role="menu">
                {servicesData.map((service) => (
                  <button
                    key={service.id}
                    type="button"
                    role="menuitem"
                    className="volter-dropdown__item"
                    onClick={() => go(service.path)}
                  >
                    <strong>{service.title}</strong>
                    <small>{service.priceFrom}</small>
                  </button>
                ))}
              </div>
            )}
          </div>

          <a
            href="#trabajos"
            onClick={(e) => {
              e.preventDefault();
              go('#trabajos');
            }}
          >
            Trabajos
          </a>

          <a
            href="#contacto"
            onClick={(e) => {
              e.preventDefault();
              go('#contacto');
            }}
          >
            Contacto
          </a>
        </nav>

        <div className="volter-navbar__right">
          <a
            href="https://wa.me/5493513717056"
            target="_blank"
            rel="noreferrer"
            className="volter-nav-wa"
          >
            WhatsApp →
          </a>

          <button
            type="button"
            className="volter-burger"
            aria-label="Abrir menú"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}