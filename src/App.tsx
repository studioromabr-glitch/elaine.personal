import { ArrowDown, ArrowUpRight, MapPin, Plus } from "lucide-react";
import { CLINIC_INFO, CREDENTIALS } from "./data/clinicData";
import "./App.css";

const whatsapp = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(CLINIC_INFO.whatsappMessage)}`;
const portrait = `${import.meta.env.BASE_URL}images/elaine-perfil.png`;
const logo = `${import.meta.env.BASE_URL}images/logo-elaine.png`;

const services = [
  {
    title: "Voltar a se exercitar",
    text: "Exercícios adaptados para retomar o movimento depois de uma lesão, cirurgia ou período sem treinar.",
  },
  {
    title: "Ganhar força e autonomia",
    text: "Treino de força, equilíbrio e mobilidade para atividades do dia a dia, com atenção especial ao envelhecimento.",
  },
  {
    title: "Treinar com adaptações",
    text: "Acompanhamento individual para quem precisa ajustar os exercícios por causa de uma condição de saúde ou limitação de movimento.",
  },
];

const questions = [
  {
    title: "Preciso já estar treinando para começar?",
    text: "Você pode procurar o Espaço Personal mesmo se estiver começando ou voltando depois de uma pausa. O ponto de partida depende da sua rotina, dos seus objetivos e de como você se movimenta hoje.",
  },
  {
    title: "Estou voltando de uma lesão ou cirurgia. Como faço?",
    text: "Converse com a Elaine sobre a fase em que você está e siga as orientações da equipe de saúde que acompanha seu caso. Isso ajuda a entender quando e como retomar os exercícios.",
  },
  {
    title: "Como consulto horários e valores?",
    text: "Fale com a Elaine pelo WhatsApp para consultar disponibilidade, valores e agendar sua avaliação no Espaço Personal.",
  },
];

function EvaluationLink() {
  return (
    <a className="button" href={whatsapp} target="_blank" rel="noopener noreferrer">
      Agendar pelo WhatsApp <ArrowUpRight size={19} aria-hidden="true" />
    </a>
  );
}

export function App() {
  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <header className="site-header">
        <div className="shell header-inner">
          <a className="brand" href="#inicio">
            <img src={logo} width="257" height="182" alt="Elaine Usberti — Espaço Personal" />
          </a>
          <nav aria-label="Navegação principal">
            <a href="#especialidades">Atendimento</a>
            <a href="#trajetoria">Sobre a Elaine</a>
            <a href="#localizacao">Localização</a>
          </nav>
          <a className="header-contact" href={whatsapp} target="_blank" rel="noopener noreferrer">
            WhatsApp <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </header>

      <main id="conteudo">
        <section className="shell hero" id="inicio" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow location"><MapPin size={16} aria-hidden="true" /> Atendimento presencial em Campinas</p>
            <h1 id="hero-title">Volte a se movimentar <em>com confiança.</em></h1>
            <p className="intro">Treino individual com Elaine Usberti para quem quer retomar os exercícios, ganhar força ou ter mais autonomia no dia a dia.</p>
            <EvaluationLink />
            <a className="text-link hero-link" href="#especialidades">
              Conheça o atendimento <ArrowDown size={16} aria-hidden="true" />
            </a>
          </div>
          <figure className="portrait">
            <img src={portrait} width="405" height="662" alt="Retrato de Elaine Usberti" fetchPriority="high" />
            <figcaption><strong>Elaine Usberti</strong><span>Profissional de Educação Física · Mestre em Biomecânica</span></figcaption>
          </figure>
        </section>

        <section className="section services" id="especialidades" aria-labelledby="services-title">
          <div className="shell split">
            <div>
              <p className="eyebrow">Atendimento individual</p>
              <h2 id="services-title">Em que posso ajudar?</h2>
              <p className="section-intro">O treino parte do que você consegue fazer hoje e do que quer voltar a fazer.</p>
            </div>
            <div className="service-list">
              {services.map((service) => (
                <article key={service.title}>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="shell section split about" id="trajetoria" aria-labelledby="about-title">
          <div>
            <p className="eyebrow">Sobre a Elaine</p>
            <h2 id="about-title">Prazer, sou Elaine.</h2>
          </div>
          <div>
            <p className="bio">Sou profissional de Educação Física e atendo no Espaço Personal, em Campinas, desde {CLINIC_INFO.since}. Meu trabalho é adaptar os exercícios à sua realidade e acompanhar sua evolução de perto.</p>
            <ul className="credentials">
              {CREDENTIALS.slice(0, 3).map(({ title }) => <li key={title}>{title}</li>)}
            </ul>
            <details>
              <summary>Mais sobre minha trajetória <Plus size={18} aria-hidden="true" /></summary>
              <ul className="credentials extra-credentials">
                {CREDENTIALS.slice(3).map(({ title, detail }) => (
                  <li key={title}><strong>{title}</strong><p>{detail}</p></li>
                ))}
              </ul>
            </details>
          </div>
        </section>

        <section className="section first-visit" aria-labelledby="visit-title">
          <div className="shell split">
            <div>
              <p className="eyebrow">Primeiro atendimento</p>
              <h2 id="visit-title">O primeiro passo é uma avaliação.</h2>
              <p className="section-intro">Na avaliação, conversamos sobre sua rotina, seu histórico e o que você quer conseguir com o treino. A partir daí, definimos como começar.</p>
            </div>
            <div className="questions">
              {questions.map(({ title, text }) => (
                <details key={title}>
                  <summary>{title} <Plus size={18} aria-hidden="true" /></summary>
                  <p>{text}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="section contact" id="localizacao" aria-labelledby="contact-title">
          <div className="shell split">
            <div>
              <p className="eyebrow">Campinas · SP</p>
              <h2 id="contact-title">Vamos marcar sua avaliação?</h2>
              <p className="section-intro">Consulte os horários disponíveis direto com a Elaine.</p>
              <EvaluationLink />
            </div>
            <div className="address">
              <MapPin size={23} aria-hidden="true" />
              <div>
                <h3>Espaço Personal</h3>
                <address>{CLINIC_INFO.address}<br />{CLINIC_INFO.cityStateZip}</address>
                <a className="text-link" href={CLINIC_INFO.mapsLink} target="_blank" rel="noopener noreferrer">
                  Como chegar <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="shell footer">
        <p>Elaine Usberti · Espaço Personal</p>
        <div>
          <a href={`tel:+${CLINIC_INFO.whatsappNumber}`}>{CLINIC_INFO.phoneDisplay}</a>
          <a href={CLINIC_INFO.instagramUrl} target="_blank" rel="noopener noreferrer">Instagram <ArrowUpRight size={15} aria-hidden="true" /></a>
          <a href={`mailto:${CLINIC_INFO.email}`}>E-mail</a>
        </div>
      </footer>
    </>
  );
}

export default App;
