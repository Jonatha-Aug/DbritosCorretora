import { Link } from 'react-router-dom';
import { company, jowDesenrolaUrl } from '../constants/company.js';

const quickLinks = [
  { label: 'INÍCIO', to: '/' },
  { label: 'SOBRE NÓS', to: '/sobre' },
  { label: 'SIMULADOR', to: '/simulador' },
  { label: 'PLANOS DE SAÚDE', to: '/planos-de-saude' },
  { label: 'SEGUROS', to: '/seguros' },
  { label: 'CONSÓRCIOS', to: '/consorcios' },
  { label: 'CONTATO', to: '/contato' },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <section className="footer-brand" aria-label="D Britos Corretora de Seguros">
          <img src="/logo.png" alt="D Britos Corretora de Seguros" />
          <p>Atendimento personalizado para proteger você, sua família e sua empresa.</p>
        </section>

        <section>
          <h2>CONTATO</h2>
          <ul className="footer-list">
            <li>
              <a href={company.whatsappUrl} target="_blank" rel="noreferrer">
                <img src="/whatsapp.png" alt="" aria-hidden="true" />
                {company.whatsapp}
              </a>
            </li>
            <li>
              <a href={`mailto:${company.email}`}>
                <img src="/email.png" alt="" aria-hidden="true" />
                {company.email}
              </a>
            </li>
            <li>
              <a href={company.instagram} target="_blank" rel="noreferrer">
                <img src="/instagram.png" alt="" aria-hidden="true" />
                @dbritoscorretora
              </a>
            </li>
            <li>
              <a href={company.facebook} target="_blank" rel="noreferrer">
                <img src="/facebook.png" alt="" aria-hidden="true" />
                /dbritoscorretora
              </a>
            </li>
          </ul>
        </section>

        <section>
          <h2>Links rápidos</h2>
          <ul className="footer-list">
            {quickLinks.map((item) => (
              <li key={item.to}>
                <Link to={item.to}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="footer-bottom">
        <p>© 2026 D Britos Corretora de Seguros. Todos os direitos reservados.</p>
        <Link to="/politica-privacidade">Política de Privacidade</Link>
        <p>
          Site criado por{' '}
          <a href={jowDesenrolaUrl} target="_blank" rel="noreferrer">
            Jow Desenrola
          </a>
        </p>
      </div>
    </footer>
  );
}
