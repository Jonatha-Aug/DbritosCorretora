const insuranceServices = [
  'Seguro Auto',
  'Seguro de Vida',
  'Seguro Residencial',
  'Consórcios',
  'Soluções para pessoas físicas e empresas',
];

const values = [
  'Atendimento humano e personalizado',
  'Transparência e ética',
  'Compromisso com o cliente',
  'Confiança e credibilidade',
  'Busca contínua pelas melhores soluções do mercado',
];

const healthPlanSolutions = [
  'Pessoa Física',
  'Famílias',
  'MEI e Pequenas Empresas',
  'Médias e Grandes Empresas',
  'Planos Empresariais por Adesão',
  'Inclusão de Dependentes',
  'Comparação entre operadoras e coberturas',
];

export default function About() {
  return (
    <section className="content-page about-page">
      <div className="page-hero">
        <h1>Sobre a D Britos Corretora de Seguros</h1>
        <p>
          Há mais de 20 anos ajudando pessoas, famílias e empresas a encontrarem a
          proteção ideal para cada momento da vida.
        </p>

        <div className="feature-callout health-callout">
          <span className="feature-icon" aria-hidden="true">
            ★
          </span>
          <div>
            <h2>Especialistas em Planos de Saúde</h2>
            <p>
              Atendimento personalizado para encontrar as melhores soluções em planos de
              saúde para você, sua família ou sua empresa.
            </p>
          </div>
        </div>
      </div>

      <div className="section-card about-story">
        <h2>Nossa História</h2>
        <p>
          Há mais de 20 anos, a D Britos Corretora de Seguros atua ajudando pessoas,
          famílias e empresas a encontrarem a proteção ideal para cada momento da vida.
        </p>
        <p>
          Somos especialistas em Planos de Saúde, oferecendo atendimento personalizado
          para identificar as melhores opções do mercado de acordo com as necessidades e o
          orçamento de cada cliente.
        </p>
        <p>Além dos planos de saúde, também atuamos com:</p>
        <ul className="check-list">
          {insuranceServices.map((service) => (
            <li key={service}>{service}</li>
          ))}
        </ul>
        <p>
          Ao longo de nossa trajetória, construímos relacionamentos baseados em confiança,
          transparência e compromisso com nossos clientes, sempre buscando oferecer um
          atendimento próximo, humano e focado em encontrar as melhores soluções de
          proteção.
        </p>
      </div>

      <div className="mission-grid">
        <article className="section-card">
          <h2>Missão</h2>
          <p>
            Proporcionar segurança e tranquilidade aos nossos clientes por meio de
            soluções em seguros e planos de saúde, com atendimento humanizado e orientação
            especializada.
          </p>
        </article>

        <article className="section-card">
          <h2>Visão</h2>
          <p>
            Ser reconhecida como uma corretora de referência em Planos de Saúde e Seguros,
            destacando-se pela excelência no atendimento, credibilidade e compromisso com
            os clientes.
          </p>
        </article>
      </div>

      <section className="values-section" aria-labelledby="values-title">
        <div className="section-heading">
          <p className="eyebrow">Princípios</p>
          <h2 id="values-title">Valores</h2>
        </div>
        <div className="mission-grid">
            {values.map((value) => (
              <article className="section-card value-section-card" key={value}>
                <p>
                  <span aria-hidden="true">✓</span> {value}
                </p>
              </article>
            ))}
        </div>
      </section>

      <section className="health-section" aria-labelledby="health-title">
        <div>
          <p className="eyebrow">Diferencial</p>
          <h2 id="health-title">Especialistas em Planos de Saúde</h2>
          <p>
            O Plano de Saúde é o principal foco da D Britos Corretora. Com mais de duas
            décadas de experiência, auxiliamos nossos clientes na escolha das melhores
            opções para:
          </p>
        </div>

        <ul className="health-grid">
          {healthPlanSolutions.map((solution) => (
            <li key={solution}>{solution}</li>
          ))}
        </ul>

        <div className="health-closing">
          <p>
            Cuidar da sua saúde é investir na sua tranquilidade e no bem-estar de quem
            você ama.
          </p>
          <p>A D Britos está pronta para ajudar você a fazer a melhor escolha.</p>
        </div>
      </section>
    </section>
  );
}
