import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { servicesData } from '../data/volterData';
import './QuoteSection.css';

export default function QuoteSection({
  phone = '5493510000000',
  email = 'contacto@voltersoluciones.com.ar',
  locationLabel = 'Córdoba Capital y provincia de Córdoba',
  scheduleLabel = 'Lunes a Sábados de 8:00 a 19:00 hs',
}) {
  const [form, setForm] = useState({
    name: '',
    whatsapp: '',
    email: '',
    service: servicesData[0]?.title || 'Instalaciones Eléctricas',
    details: '',
  });
  const [sentNotice, setSentNotice] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const text = [
      'Hola Kevin, quiero solicitar un presupuesto desde la web de Volter Soluciones:',
      `• Nombre: ${form.name || '-'}`,
      `• Teléfono/WhatsApp: ${form.whatsapp || '-'}`,
      `• Email: ${form.email || '-'}`,
      `• Servicio: ${form.service}`,
      `• Detalle: ${form.details || '-'}`,
    ].join('\n');

    setSentNotice(true);
    window.open(
      `https://wa.me/${phone}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <section id="contacto" className="volter-quote">
      <div className="container">
        <div className="volter-quote__head">
          <h2>
            Solicitar <span>presupuesto</span>
          </h2>
          <p>
            Completá el formulario o escribinos por WhatsApp. Te respondemos a la brevedad con
            asesoramiento en Córdoba.
          </p>
        </div>

        <div className="volter-quote__grid">
          <aside className="volter-quote__channels">
            <h3>Canales de atención</h3>
            <p className="volter-quote__channels-sub">
              Atendemos hogares, comercios, obras e industrias en Córdoba.
            </p>

            <ul className="volter-quote__info-list">
              <li>
                <MapPin size={18} className="volter-quote__icon" />
                <div>
                  <strong>Ubicación</strong>
                  <span>{locationLabel}</span>
                </div>
              </li>

              <li>
                <Phone size={18} className="volter-quote__icon" />
                <div>
                  <strong>Teléfono / WhatsApp</strong>
                  <span>+54 9 351 000-0000</span>
                </div>
              </li>

              <li>
                <Mail size={18} className="volter-quote__icon" />
                <div>
                  <strong>Correo electrónico</strong>
                  <span>{email}</span>
                </div>
              </li>

              <li>
                <Clock size={18} className="volter-quote__icon" />
                <div>
                  <strong>Horario de atención</strong>
                  <span>{scheduleLabel}</span>
                </div>
              </li>
            </ul>
          </aside>

          <form className="volter-quote__form" onSubmit={handleSubmit}>
            <div className="volter-quote__field">
              <label htmlFor="quote-name">Nombre y apellido / Empresa *</label>
              <input
                id="quote-name"
                name="name"
                type="text"
                required
                placeholder="Ej: Lucas Gómez / Local Centro"
                value={form.name}
                onChange={handleChange}
              />
            </div>

            <div className="volter-quote__row">
              <div className="volter-quote__field">
                <label htmlFor="quote-wa">Teléfono / WhatsApp *</label>
                <input
                  id="quote-wa"
                  name="whatsapp"
                  type="tel"
                  required
                  placeholder="Ej: 351 123 4567"
                  value={form.whatsapp}
                  onChange={handleChange}
                />
              </div>

              <div className="volter-quote__field">
                <label htmlFor="quote-email">Email</label>
                <input
                  id="quote-email"
                  name="email"
                  type="email"
                  placeholder="correo@ejemplo.com"
                  value={form.email}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="volter-quote__field">
              <label htmlFor="quote-service">Servicio a cotizar</label>
              <select
                id="quote-service"
                name="service"
                value={form.service}
                onChange={handleChange}
              >
                {servicesData.map((srv) => (
                  <option key={srv.id} value={srv.title}>
                    {srv.title} ({srv.priceFrom})
                  </option>
                ))}
              </select>
            </div>

            <div className="volter-quote__field">
              <label htmlFor="quote-details">Detalle de la consulta *</label>
              <textarea
                id="quote-details"
                name="details"
                rows={4}
                required
                placeholder="Contanos zona o barrio de Córdoba, qué necesitás o qué falla tenés..."
                value={form.details}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="volter-quote__submit">
              <span>Continuar y enviar</span>
              <Send size={16} />
            </button>

            {sentNotice && (
              <p className="volter-quote__notice">
                Mensaje armado con tus datos. Si no se abrió WhatsApp, revisá el bloqueador de
                ventanas emergentes.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}