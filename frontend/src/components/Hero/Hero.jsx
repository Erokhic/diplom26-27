import './Hero.css';
import heroImage from '../../assets/hero-placeholder.png';

export const Hero = ({ phone, tel }) => (
    <section className="hero section-wave" id="about">
        <div className="site-container hero__container">
            <div className="hero__content">
                <h1>Ваша улыбка - <span>наша забота</span></h1>
                <p className="hero__description">
                    Современная стоматология с заботой о вас.<br />
                    Продуманный подход, бережное лечение и комфорт, которому можно доверять.
                </p>
                <div className="hero__buttons">
                    <a href={tel} className="button">Записаться по телефону →</a>
                    <a href="#advantages" className="button button--outline">Узнать больше →</a>
                </div>
                <p className="hero__schedule">
                    <a href={tel}>{phone}</a> · Приём по предварительной записи
                </p>
            </div>
            <div className="hero__image">
                <img src={heroImage} alt="Место для фотографии клиники" />
            </div>
        </div>
    </section>
);