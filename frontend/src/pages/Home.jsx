import { Hero } from '../components/Hero/Hero';
import { Advantages } from '../components/Advantages/Advantages';
import { Services } from '../components/Services/Services';
import { Doctors } from '../components/Doctors/Doctors';
import { Reviews } from '../components/Reviews/Reviews';
import granat from '../assets/granat.png';

export const Home = ({ phone, tel }) => {
    return (
        <main>
            <Hero phone={phone} tel={tel} />
            <Advantages />
            <Services />
            <Doctors />
            <Reviews />

            <section className="appointment" id="appointment">
                <div className="site-container appointment__card">
                    <div className="appointment__content">
                        <h2>Запишитесь на приём</h2>
                        <p>Для записи на консультацию или лечение позвоните нам.</p>
                        <a className="appointment__phone" href={tel}>{phone}</a>
                        <a className="button button--white" href={tel}>
                            Позвонить в клинику →
                        </a>
                    </div>
                    <div className="appointment__visual">
                        <img src={granat} alt="" />
                    </div>
                </div>
            </section>
        </main>
    );
};