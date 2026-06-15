import { company } from '../constants/company.js';

export default function PrivacyPolicy() {
  return (
    <section className="page-content">
      <p className="eyebrow">Política de Privacidade</p>
      <h1>Privacidade e uso de dados</h1>

      <p>
        A D Britos Corretora de Seguros valoriza a privacidade dos usuários e utiliza os
        dados coletados apenas para atendimento, relacionamento comercial e elaboração de
        cotações de seguros.
      </p>

      <h2>Dados coletados</h2>
      <p>
        Podemos coletar dados enviados por formulários do site, incluindo nome, WhatsApp,
        e-mail, cidade, estado e informações relacionadas ao seguro de interesse.
      </p>

      <h2>Uso dos dados</h2>
      <p>
        Os dados são usados para contato comercial, análise da solicitação, retorno sobre
        cotações e continuidade do atendimento solicitado pelo usuário.
      </p>

      <h2>Cookies</h2>
      <p>
        Este site pode utilizar cookies agora ou futuramente para melhorar a experiência,
        entender a navegação, analisar acessos e apoiar campanhas de atendimento e marketing.
      </p>

      <h2>Exclusão de dados</h2>
      <p>
        O usuário pode solicitar a exclusão dos seus dados a qualquer momento pelo contato
        oficial da corretora.
      </p>

      <h2>Contato oficial</h2>
      <p>
        Para dúvidas ou solicitações sobre privacidade, entre em contato pelo e-mail{' '}
        <a href={`mailto:${company.email}`}>{company.email}</a>.
      </p>
    </section>
  );
}
