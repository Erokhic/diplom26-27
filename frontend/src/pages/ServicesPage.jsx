import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApi } from '../api';
import { ServiceCard } from '../components/Services/ServiceCard';
import { Appointment } from '../components/Appointment';
import './ServicesPage.css';

export const ServicesPage = ({ phone, tel }) => {
    const { data: services, error } = useApi('/services');
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('');

    const categories = [...new Set(
        (services || []).map(service => service.category).filter(Boolean)
    )];

  const filteredServices = (services || []).filter(service =>
    (' ' + service.name.toLowerCase())
        .includes(' ' + search.trim().toLowerCase()) &&
    (!category || service.category === category)
);
    return (
        <main>
            <section className="catalog">
                <div className="site-container">
                    <nav className="catalog__breadcrumbs" aria-label="Хлебные крошки">
                        <Link to="/">Главная</Link> / Услуги
                    </nav>

                    <div className="catalog__heading">
                        <span className="catalog__label">УСЛУГИ</span>
                        <h1>Услуги клиники</h1>
                        <p>Лечение, профилактика и восстановление зубов.
                            Ознакомьтесь с направлениями и уточните стоимость в клинике.</p>
                    </div>

                    <div className="catalog__toolbar">
                        <div className="catalog__search">
                            <label htmlFor="service-search">Поиск услуги</label>
                            <input
                                id="service-search"
                                type="search"
                                placeholder="Название услуги"
                                value={search}
                                onChange={event => setSearch(event.target.value)}
                            />
                        </div>

                        <div className="catalog__filters">
                            <button
                                type="button"
                                aria-pressed={category === ''}
                                onClick={() => setCategory('')}
                            >
                                Все услуги
                            </button>

                            {categories.map(item => (
                                <button
                                    type="button"
                                    key={item}
                                    aria-pressed={category === item}
                                    onClick={() => setCategory(item)}
                                >
                                    {item}
                                </button>
                            ))}
                        </div>
                    </div>

                    {error && <p role="alert">Не удалось загрузить услуги</p>}
                    {!services && !error && <p role="status">Загрузка...</p>}
                    {services && filteredServices.length === 0 && (
                        <p role="status">Услуги не найдены</p>
                    )}

                    <div className="services__grid">
                        {filteredServices.map(service => (
                            <ServiceCard key={service.id} service={service} />
                        ))}
                    </div>

                    <div className="catalog__notice">
                        <p>Стоимость в карточках ориентировочная.
                            Индивидуальный план лечения определяется после осмотра.</p>
                        <Link to="/prices" className="button button--outline">
                            Открыть прейскурант →
                        </Link>
                    </div>
                </div>
            </section>

            <Appointment phone={phone} tel={tel} />
        </main>
    );
};