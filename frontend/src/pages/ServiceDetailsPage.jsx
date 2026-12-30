import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useApi } from '../api';
import { ServiceCard } from '../components/Services/ServiceCard';
import './ServicesPage.css';
import './ServiceDetailsPage.css';

const formatPrice = value => Number(value).toLocaleString('ru-RU');

export const ServiceDetailsPage = ({ phone, tel }) => {
    const { id } = useParams();

    return <ServiceDetails key={id} id={id} phone={phone} tel={tel} />;
};

const ServiceDetails = ({ id, phone, tel }) => {
    const { data: service, error } = useApi('/services/' + encodeURIComponent(id));
    const { data: services } = useApi('/services');

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'instant' });
    }, []);

    const otherServices = (services || [])
        .filter(item => item.id !== Number(id))
        .slice(0, 3);

    if (error || !service) {
        return (
            <main className="catalog service-detail">
                <div className="site-container">
                    <p role="status">
                        {error ? 'Услуга недоступна' : 'Загрузка...'}
                    </p>
                    <Link to="/services__all" className="card-link">
                        Вернуться к услугам →
                    </Link>
                </div>
            </main>
        );
    }

    const [description, ...procedures] = (service.description || '')
        .split('\n')
        .map(line => line.trim())
        .filter(Boolean);

    return (
        <main className="catalog service-detail">
            <div className="site-container">
                <nav className="catalog__breadcrumbs" aria-label="Хлебные крошки">
                    <Link to="/">Главная</Link> /{' '}
                    <Link to="/services__all">Услуги</Link> / {service.name}
                </nav>

                <div className="catalog__heading">
                    <span className="catalog__label">УСЛУГИ</span>
                    <h1>{service.name}</h1>
                    <p>{service.category}</p>
                </div>

                <div className="service-detail__layout">
                    <section className="service-detail__information">
                        <h2>О процедуре</h2>

                        <p>{description || 'Подробную информацию об услуге можно уточнить в клинике.'}</p>

                        {procedures.length > 0 && (
                            <>
                                <h3>Что входит</h3>
                                <ul>
                                    {procedures.map((item, index) => (
                                        <li key={index}>{item}</li>
                                    ))}
                                </ul>
                            </>
                        )}
                    </section>

                    <aside className="service-detail__price-card">
                        <span className="service-detail__label">
                            ОРИЕНТИРОВОЧНАЯ СТОИМОСТЬ
                        </span>

                        <strong className="service-detail__price">
                            {service.price_max == null
                                ? `от ${formatPrice(service.price_min)} ₽`
                                : `${formatPrice(service.price_min)}–${formatPrice(service.price_max)} ₽`}
                        </strong>

                        <p>Точная стоимость определяется после осмотра.</p>

                        <Link to="/prices" className="card-link">
                            Актуальный прейскурант →
                        </Link>

                        <div className="service-detail__phone-block">
                            <p>Запись только по телефону</p>
                            <a href={tel} className="service-detail__phone">
                                {phone}
                            </a>
                            <Link to="/contacts" className="button">
                                Контакты клиники →
                            </Link>
                        </div>
                    </aside>
                </div>

                {otherServices.length > 0 && (
                    <section className="service-detail__related">
                        <div className="section-header">
                            <h2 className="section-title">Другие услуги</h2>
                            <Link to="/services" className="button button--outline">
                                Все услуги →
                            </Link>
                        </div>
                        <div className="services__grid">
                            {otherServices.map(item => (
                                <ServiceCard key={item.id} service={item} />
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </main>
    );
};