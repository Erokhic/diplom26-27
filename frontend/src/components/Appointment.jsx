import granat from '../assets/granat.png';

export const Appointment = ({ phone, tel }) => {
    return (
        <section className="appointment">
            <div className="site-container appointment__card">
                <div className="appointment__content">
                    <h2>Запишитесь на приём</h2>
                    <p>Для записи на консультацию или лечение позвоните нам.</p>
                    <a href={tel} className="appointment__phone">{phone}</a>
                    <a href={tel} className="button button--white">
                        Позвонить в клинику →
                    </a>
                </div>
                <div className="appointment__visual">
                    <img src={granat} alt="" />
                </div>
            </div>
        </section>
    );
};