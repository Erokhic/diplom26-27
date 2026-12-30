import { useState, useEffect } from 'react';
import './Services.css';
import toothIcon from '../../assets/icons/tooth.svg';
import { ServiceCard } from './ServiceCard';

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
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
};