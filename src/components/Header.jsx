import { Link } from 'react-router-dom';

const navItems = [
  { label: 'Início', to: '/' },
  { label: 'Sobre', to: '/sobre' },
  { label: 'Planos', to: '/planos' },
  { label: 'Simulador', to: '/simulador' },
  { label: 'Contato', to: '/contato' },
];

export default function Header() {
  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="D Britos Corretora de Seguros">
        <img src="/logo.png" alt="D Britos Corretora de Seguros" />
      </Link>

      <nav className="site-nav" aria-label="Navegação principal">
        {navItems.map((item) => (
          <Link className="nav-item" key={item.to} to={item.to}>
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
