import shield from '../../assets/icons/shield.svg';
import tooth from '../../assets/icons/tooth.svg';
import heart from '../../assets/icons/heart.svg';
import clock from '../../assets/icons/clock.svg';
import './Advantages.css';

const advantages = [
  { title: 'Бережное лечение', description: 'Внимательное отношение к пациентам.', icon: shield },
  { title: 'Современные технологии', description: 'Подход с учётом клинической ситуации.', icon: tooth },
  { title: 'Индивидуальный подход', description: 'Понятный план и стоимость.', icon: heart },
  { title: 'Комфорт на каждом этапе', description: 'Приём по предварительной записи.', icon: clock }
];

export const Advantages = () => (
  <section className="advantages" id="advantages" aria-label="Преимущества клиники">
    <div className="site-container advantages__grid">
      {advantages.map(advantage => (
        <article className="advantages__item" key={advantage.title}>
          <div className="advantages__icon">
            <img src={advantage.icon} alt="" />
          </div>
          <h2>{advantage.title}</h2>
          <p>{advantage.description}</p>
        </article>
      ))}
    </div>
  </section>
);