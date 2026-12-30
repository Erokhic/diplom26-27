import { useState } from 'react';
import logo from '../../assets/gran-at-logo.svg';
import './Header.css';

const links = [
    ['Услуги', '#services'],
    ['Врачи', '#doctors'],
    ['О клинике', '#about'],
    ['Цены', '/prices'],
    ['Новости и акции', '/news'],
    ['Отзывы', '#reviews'],
    ['Галерея', '/gallery'],
    ['Контакты', '#contacts'],
    ['Пациентам', '/patients']
];

export const Header = ({ phone, tel, clinicName }) => {
    const [open, setOpen] = useState(false);

    return (
        <header className="header">
            <div className="header__top">
                <div className="site-container header__top-row">
                    <div className="header__utility">
                        <a href="/accessibility">Версия для слабовидящих</a>
                        <a href="/search">Поиск по сайту</a>
                        <a href="/sitemap">Карта сайта</a>
                    </div>
                </div>
            </div>

            <div className="site-container header__main">
                <a className="header__logo" href="/" aria-label="На главную">
                    <img src={logo} alt="ГранАТ — стоматология" />
                </a>
                <button className="header__menu-button" type="button"
                    aria-expanded={open} aria-controls="header-navigation"
                    onClick={() => setOpen(!open)}
                >
                    {open ? 'Закрыть' : 'Меню'}
                </button>
                <nav id="header-navigation" className={`header__nav ${open ? 'header__nav--open' : ''}`}
                    aria-label="Основная навигация">
                    {links.map(([label, href]) => (
                        <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
                    ))}
                </nav>
                <div className="header__actions">
                    <a className="header__phone" href={tel}>{phone}</a>
                    <a className="button header__call" href={tel}>Позвонить →</a>
                </div>
            </div>
        </header>
    );
};