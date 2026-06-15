import { Link } from 'react-router-dom';
import { company } from '../constants/company.js';

export default function Home() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="eyebrow">D Britos Corretora de Seguros</p>
        <h1>Proteja o que importa com a D Britos Corretora de Seguros.</h1>
        <p>
          Atendimento personalizado para encontrar o seguro ideal para você, sua família,
          seu veículo ou sua empresa.
        </p>

        <div className="hero-actions">
          <Link className="button-primary" to="/contato">
            Solicitar Cotação
          </Link>
          <Link className="button-secondary" to="/simulador">
            Simular Seguro
          </Link>
          <a
            className="button-link whatsapp-hero-button"
            href={company.whatsappUrl}
            target="_blank"
            rel="noreferrer"
          >
            <img src="/whatsapp.png" alt="" aria-hidden="true" />
            Falar no WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
