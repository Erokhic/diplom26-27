import './Footer.css';
import logo from '../../assets/gran-at-logo.svg';

const sections = [
    { title: 'Разделы сайта', links: [
        ['Услуги', '#services'], ['Врачи', '#doctors'], ['О клинике', '#about'],
        ['Цены', '/prices'], ['Новости и акции', '/news']
    ] },
    { title: 'Информация', links: [
        ['Отзывы', '#reviews'], ['Галерея', '/gallery'], ['Контакты', '#contacts'],
        ['Пациентам', '/patients'], ['Карта сайта', '/sitemap']
    ] },
    { title: 'Документы', links: [
        ['Политика конфиденциальности', '/privacy'],
        ['Согласие на обработку данных', '/consent'],
        ['Оценить качество условий', '/survey'],
        ['Вход администратора', '/admin']
    ] }
];

export function Footer({ contacts, phone, tel }) {
    return (
        <footer className="footer" id="contacts">
            <div className="site-container">
                <div className="footer__grid">
                    <div className="footer__brand">
                        <a href="/" aria-label="На главную">
                            <img src={logo} alt="ГранАТ — стоматология" />
                        </a>
                        <p>Приём по предварительной записи</p>
                        <a className="footer__phone" href={tel}>{phone}</a>
                        {contacts?.email && <a href={`mailto:${contacts.email}`}>{contacts.email}</a>}
                        {contacts?.opening_hours && <p>{contacts.opening_hours}</p>}
                        {contacts?.address && <p>{contacts.address}</p>}
                    </div>
                    {sections.map(section => (
                        <div className="footer__column" key={section.title}>
                            <h3>{section.title}</h3>
                            {section.links.map(([label, href]) => (
                                <a key={href} href={href}>{label}</a>
                            ))}
                        </div>
                    ))}
                </div>
                <div className="footer__copyright">
                    © {contacts?.clinic_name || 'Стоматология «ГранАТ»'} · Информационный веб-сервис
                </div>
            </div>
        </footer>
    );
}