import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { company } from '../constants/company.js';

const navItems = [
  { label: 'INÍCIO', to: '/' },
  { label: 'SOBRE NÓS', to: '/sobre' },
  { label: 'SIMULADOR', to: '/simulador' },
  { label: 'PLANOS DE SAÚDE', to: '/planos-de-saude' },
  { label: 'SEGUROS', to: '/seguros' },
  { label: 'CONSÓRCIOS', to: '/consorcios' },
  { label: 'CONTATO', to: '/contato' },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function closeMenu() {
    setIsMenuOpen(false);
  }

  useEffect(() => {
    if (!isMenuOpen) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        closeMenu();
      }
    }

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen]);

  return (
    <header className="site-header">
      <div className="header-topline">
        <Link className="brand" to="/" aria-label="D Britos Corretora de Seguros" onClick={closeMenu}>
          <img src="/logo.png" alt="D Britos Corretora de Seguros" />
        </Link>

        <button
          aria-controls="main-navigation"
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          className="menu-toggle"
          onClick={() => setIsMenuOpen((current) => !current)}
          type="button"
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
      </div>

      <nav className="site-nav" id="main-navigation" aria-label="Navegação principal">
        {navItems.map((item) => (
          <NavLink
            className={({ isActive }) => `nav-item${isActive ? ' nav-item-active' : ''}`}
            end={item.to === '/'}
            key={item.to}
            onClick={closeMenu}
            to={item.to}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <button
        aria-hidden={!isMenuOpen}
        aria-label="Fechar menu"
        className={`drawer-overlay${isMenuOpen ? ' drawer-overlay-open' : ''}`}
        onClick={closeMenu}
        tabIndex={isMenuOpen ? 0 : -1}
        type="button"
      />

      <aside
        aria-hidden={!isMenuOpen}
        className={`mobile-drawer${isMenuOpen ? ' mobile-drawer-open' : ''}`}
      >
        <div className="drawer-header">
          <Link className="drawer-brand" to="/">
            <img src="/logo.png" alt="D Britos Corretora de Seguros" />
          </Link>

          <button className="drawer-close" type="button" aria-label="Fechar menu" onClick={closeMenu}>
            ×
          </button>
        </div>

        <nav className="drawer-nav" aria-label="Navegação mobile">
          {navItems.map((item) => (
            <NavLink
              className={({ isActive }) => `drawer-nav-item${isActive ? ' drawer-nav-item-active' : ''}`}
              end={item.to === '/'}
              key={item.to}
              to={item.to}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <a className="drawer-whatsapp" href={company.whatsappUrl} target="_blank" rel="noreferrer">
          <img src="/whatsapp.png" alt="" aria-hidden="true" />
          Falar no WhatsApp
        </a>
      </aside>
    </header>
  );
}
