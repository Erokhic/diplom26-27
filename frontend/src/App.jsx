import './App.css';
import { useApi, phoneLink } from './api';
import { Header } from './components/Header/Header';
import { Footer } from './components/Footer/Footer';
import { Home } from './pages/Home';
import {Routes , Route} from 'react-router-dom'
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailsPage } from './pages/ServiceDetailsPage';
import { PricesPage } from './pages/PricesPage';

function App() {
    const { data: contacts } = useApi('/contacts');
    const phone = contacts?.phone || '8 (903) 128-32-32';
    const tel = phoneLink(phone);

    return (
        <>
            <Header phone={phone} tel={tel} />

<Routes>
<Route path='/' element={<Home phone={phone} tel={tel} />}/>
<Route path="/services__all" element={<ServicesPage phone={phone} tel={tel} />} />
<Route path="/services/:id" element={<ServiceDetailsPage phone={phone} tel={tel} />} />
<Route path="/prices" element={<PricesPage />} />
</Routes>
            <Footer contacts={contacts} phone={phone} tel={tel} />
        </>
    );
}

export default App;