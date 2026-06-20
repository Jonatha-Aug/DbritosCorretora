import { Link } from 'react-router-dom';
import { company } from '../constants/company.js';

export default function Home() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="eyebrow">D Britos Corretora de Seguros</p>

        <h1>
          Especialistas em Planos de Saúde para você, sua família e sua empresa.
        </h1>

        <p>
          Há mais de 20 anos ajudando pessoas e empresas a encontrarem as melhores
          soluções em planos de saúde, com atendimento humanizado, orientação
          especializada e opções que cabem no seu momento de vida.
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
