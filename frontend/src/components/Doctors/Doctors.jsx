import { useApi, photoUrl } from '../../api';
import './Doctors.css';

export const Doctors = () => {
    const { data: doctors, error } = useApi('/doctors');

    return (
        <section className="doctors section section-wave" id="doctors">
            <div className="site-container">
                <div className="section-header">
                    <div>
                        <h2 className="section-title">Наши врачи</h2>
                        <p className="section-subtitle">Профессионалы, которым доверяют пациенты</p>
                    </div>
                    <a href="/doctors_all" className="button button--outline">Все врачи →</a>
                </div>

                {error && <p role="alert">Не удалось загрузить список врачей.</p>}
                {!doctors && !error && <p role="status">Загрузка...</p>}
                {doctors?.length === 0 && <p>Информация о врачах пока не добавлена.</p>}

                <div className="doctors__grid">
                    {doctors?.slice(0, 3).map(doctor => {
                        const name = [doctor.last_name, doctor.first_name, doctor.middle_name]
                            .filter(Boolean).join(' ');

                        return (
                            <article className="doctor-card" key={doctor.id}>
                                <div className="doctor-card__photo">
                                    <div className="avatar-placeholder" aria-hidden="true" />
                                    {doctor.photo_url && (
                                        <img src={photoUrl(doctor.photo_url)} alt={name}
                                            onError={event => { event.currentTarget.hidden = true; }} />
                                    )}
                                </div>
                                <div className="doctor-card__content">
                                    <h3>{name}</h3>
                                    <p>{doctor.specialization || doctor.position}</p>
                                    <a className="card-link" href={`/doctors/${doctor.id}`}>Подробнее →</a>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};