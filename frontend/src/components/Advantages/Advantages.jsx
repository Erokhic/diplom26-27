import shield from '../../assets/icons/shield.svg';
import tooth from '../../assets/icons/tooth.svg';
import './Advantages.css';

const advantages = [
    { title: 'Бережное лечение', description: 'Внимательное отношение к пациентам.', icon: shield },
    { title: 'Современные технологии', description: 'Подход с учётом клинической ситуации.', icon: tooth },
    { title: 'Индивидуальный подход', description: 'Понятный план и стоимость.', symbol: '♡' },
    { title: 'Комфорт на каждом этапе', description: 'Приём по предварительной записи.', symbol: '◷' }
];

export const Advantages = () => (
    <section className="advantages" id="advantages" aria-label="Преимущества клиники">
        <div className="site-container advantages__grid">
            {advantages.map(advantage => (
                <article className="advantages__item" key={advantage.title}>
                    <div className="advantages__icon" aria-hidden="true">
                        {advantage.icon
                            ? <img src={advantage.icon} alt="" />
                            : <span>{advantage.symbol}</span>
                        }
                    </div>
                    <h2>{advantage.title}</h2>
                    <p>{advantage.description}</p>
                </article>
            ))}
        </div>
    </section>
);