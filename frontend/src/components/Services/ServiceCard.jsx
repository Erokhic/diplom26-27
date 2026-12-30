import { Link } from 'react-router-dom';
import toothIcon from '../../assets/icons/tooth.svg';
import shieldIcon from '../../assets/icons/shield.svg';
import './Services.css';

const formatPrice = value => Number(value).toLocaleString('ru-RU');

export const ServiceCard = ({ service }) => {
    return (
        <article className="service-card">
            <div className="service-card__icon">
                <img src={service.id === 9 ? shieldIcon : toothIcon} alt="" />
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

                <Link to={`/services/${service.id}`} className="card-link">
                    Подробнее →
                </Link>
            </div>
        </article>
    );
};