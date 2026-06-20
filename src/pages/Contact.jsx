import { company } from '../constants/company.js';

const contactMethods = [
  {
    title: 'WhatsApp',
    value: company.whatsapp,
    action: 'Chamar no WhatsApp',
    href: company.whatsappUrl,
    icon: '/whatsapp.png',
    external: true,
  },
  {
    title: 'E-mail',
    value: company.email,
    action: 'Enviar e-mail',
    href: `mailto:${company.email}`,
    icon: '/email.png',
  },
  {
    title: 'Instagram',
    value: '@dbritoscorretora',
    action: 'Abrir Instagram',
    href: company.instagram,
    icon: '/instagram.png',
    external: true,
  },
  {
    title: 'Facebook',
    value: '/dbritoscorretora',
    action: 'Abrir Facebook',
    href: company.facebook,
    icon: '/facebook.png',
    external: true,
  },
];

export default function Contact() {
  return (
    <section className="content-page contact-page">
      <div className="page-hero contact-hero">
        <h1>Entre em Contato</h1>
        <p>Estamos prontos para ajudar você a encontrar o seguro ideal.</p>
      </div>

      <div className="contact-grid">
        {contactMethods.map((method) => (
          <a
            className="contact-card"
            href={method.href}
            key={method.title}
            rel={method.external ? 'noreferrer' : undefined}
            target={method.external ? '_blank' : undefined}
          >
            <span className="contact-icon">
              <img src={method.icon} alt="" aria-hidden="true" />
            </span>
            <span className="contact-content">
              <strong>{method.title}</strong>
              <span>{method.value}</span>
              <em>{method.action}</em>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
