import './App.css';
import { useApi, phoneLink } from './api';
import { Header } from './components/Header/Header';
import { Footer } from './components/Footer/Footer';
import { Home } from './pages/Home';

function App() {
    const { data: contacts } = useApi('/contacts');
    const phone = contacts?.phone || '8 (903) 128-32-32';
    const tel = phoneLink(phone);

    return (
        <>
            <Header phone={phone} tel={tel} />
            <Home phone={phone} tel={tel} />
            <Footer contacts={contacts} phone={phone} tel={tel} />
        </>
    );
}

export default App;