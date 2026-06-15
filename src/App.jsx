import { Outlet } from 'react-router-dom';
import CookieBanner from './components/CookieBanner.jsx';
import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <CookieBanner />
    </>
  );
}
