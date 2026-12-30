import { useState, useEffect } from 'react';
import './Services.css';
import toothIcon from '../../assets/icons/tooth.svg';

const formatPrice = (value) => Number(value).toLocaleString('ru-RU');


const featuredIds = [9, 3, 10];

export const Services = () => {
  const [services, setServices] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    fetch(`${import.meta.env.VITE_API_URL}/services`, {
      signal: controller.signal
    })
      .then(response => {
        if (!response.ok) throw new Error('Ошибка загрузки');
        return response.json();
      })
      .then(data => setServices(data))
      .catch(error => {
        if (error.name !== 'AbortError') setError(true);
      });

    return () => controller.abort();
  }, []);

  const featuredServices = featuredIds
    .map(id => services?.find(service => service.id === id))
    .filter(Boolean);

  return (
    <section className="services" id="services">
      <div className="services__container">
        <div className="services__header">
          <h2 className="services__subtitle">Услуги</h2>
          <a href="/services__all" className="services__all-button">
            Все услуги <span aria-hidden="true">→</span>
          </a>
        </div>

        {error && <p role="alert">Не удалось загрузить услуги</p>}
        {!services && !error && <p role="status">Загрузка...</p>}
        {services && featuredServices.length === 0 && (
          <p>Услуги пока не добавлены</p>
        )}

        <div className="services__grid">
          {featuredServices.map(service => (
            <article className="service-card" key={service.id}>
              <div className="service-card__icon">
                <img src={toothIcon} alt="" />
              </div>
             

              <h3 className="service-card__title">{service.name}</h3>

              {service.description && (
                <p className="service-card__description">
                  {service.description}
                </p>
              )}

              <div className="service-card__bottom">
                <strong className="service-card__price">
                  {service.price_max == null
                    ? `от ${formatPrice(service.price_min)} ₽`
                    : `${formatPrice(service.price_min)}–${formatPrice(service.price_max)} ₽`}
                </strong>
                <a href={`/services/${service.id}`} className="service-card__button">
                  Подробнее <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};