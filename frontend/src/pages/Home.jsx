import { Hero } from '../components/Hero/Hero';
import { Advantages } from '../components/Advantages/Advantages';
import { Services } from '../components/Services/Services';
import { Doctors } from '../components/Doctors/Doctors';
import { Reviews } from '../components/Reviews/Reviews';

import { Appointment } from '../components/Appointment';

export const Home = ({ phone, tel }) => {
    return (
        <main>
            <Hero phone={phone} tel={tel} />
            <Advantages />
            <Services />
            <Doctors />
            <Reviews />

           <Appointment phone={phone} tel={tel} />
        </main>
    );
};