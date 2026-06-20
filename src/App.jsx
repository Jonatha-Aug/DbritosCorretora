import { Outlet, useLocation } from 'react-router-dom';
import CookieBanner from './components/CookieBanner.jsx';
import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';

export default function App() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <>
      <Header />
      <main className={isAdminRoute ? undefined : 'page-transition'} key={location.pathname}>
        <Outlet />
      </main>
      <Footer />
      <CookieBanner />
    </>
  );
}
