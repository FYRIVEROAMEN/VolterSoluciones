import { useEffect, useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { servicesData } from '../data/volterData';
import { createQuote, getServices } from '../api/volterApi';
import './QuoteSection.css';

export default function QuoteSection({
  email = 'solucionesvolter@gmail.com',
  locationLabel = 'Córdoba Capital y provincia de Córdoba',
  scheduleLabel = 'Lunes a Sábados de 8:00 a 19:00 hs',
}) {
  const [services, setServices] = useState(servicesData);
  const [form, setForm] = useState({
    name: '',
    whatsapp: '',
    email: '',
    service: servicesData[0]?.title || 'Instalaciones Eléctricas',
    details: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [sentNotice, setSentNotice] = useState(false);

  useEffect(() => {
    let active = true;

    getServices()
      .then((res) => {
        if (active && Array.isArray(res.data?.data) && res.data.data.length > 0) {
          setServices(res.data.data);
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setErrorMsg('');
    setSentNotice(false);
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSentNotice(false);
    setSubmitting(true);

    const matchedService = services.find((srv) => srv.title === form.service);
    const payload = {
      name: form.name.trim(),
      phone: form.whatsapp.trim(),
      serviceId: matchedService?.id || 'electricidad',
      message: form.email
        ? `${form.details.trim()} | Email: ${form.email.trim()}`
        : form.details.trim(),
    };

    try {
      await createQuote(payload);
      setSentNotice(true);
      setForm({
        name: '',
        whatsapp: '',
        email: '',
        service: services[0]?.title || 'Instalaciones Eléctricas',
        details: '',
      });
    } catch (err) {
      setErrorMsg(
        err.response?.data?.message || 'No se pudo registrar la consulta en el servidor.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contacto" className="volter-quote">
      <div className="container">
        <div className="volter-quote__head">
          <h2>
            Solicitar <span>presupuesto</span>
          </h2>
          <p>
            Completá el formulario y te respondemos a la brevedad con asesoramiento en Córdoba.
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
                  <span>+54 9 351 371 7056</span>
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
                {services.map((srv) => (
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

            <button type="submit" className="volter-quote__submit" disabled={submitting}>
              <span>{submitting ? 'Enviando...' : 'Continuar y enviar'}</span>
              <Send size={16} />
            </button>

            {errorMsg && (
              <p className="volter-quote__notice volter-quote__notice--error">
                {errorMsg}
              </p>
            )}

            {sentNotice && (
              <p className="volter-quote__notice volter-quote__notice--success">
                Tu consulta quedó registrada correctamente, Nos contactaremos a la brevedad.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}