import { useState } from "react";
import { Activity, ArrowDown, ArrowUpRight, Dumbbell, MapPin, Plus, SlidersHorizontal } from "lucide-react";
import { CLINIC_INFO, CREDENTIALS } from "./data/clinicData";
import "./App.css";

const whatsapp = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(CLINIC_INFO.whatsappMessage)}`;
const portrait = `${import.meta.env.BASE_URL}images/elaine-perfil.png`;
const logo = `${import.meta.env.BASE_URL}images/logo-elaine.png`;

const sectionPhotos: Partial<Record<"atendimento" | "trajetoria" | "estudio", { src: string; alt: string }>> = {
  // Inserir as fotos aprovadas em public/images e preencher os campos abaixo.
};

const services = [
  {
    title: "Retorno após lesão ou cirurgia",
    text: "Retome os exercícios de acordo com a sua fase de recuperação e as orientações da equipe de saúde que acompanha seu caso.",
    examples: "Joelho, coluna, ombro e retorno ao esporte",
    icon: Activity,
  },
  {
    title: "Força e autonomia",
    text: "Treino para quem quer fortalecer o corpo, trabalhar o equilíbrio e se movimentar melhor nas atividades do dia a dia.",
    examples: "Envelhecimento, mobilidade e equilíbrio",
    icon: Dumbbell,
  },
  {
    title: "Exercício adaptado",
    text: "Ajuste de exercícios, intensidade e progressão para quem precisa de um treino que leve em conta a sua condição de saúde.",
    examples: "Condições metabólicas e neurológicas",
    icon: SlidersHorizontal,
  },
];

const visitSteps = [
  { title: "Conversa inicial", text: "Conte o que quer melhorar, como é sua rotina e quais cuidados você já segue." },
  { title: "Avaliação individual", text: "A Elaine considera seu histórico, seus objetivos e como você se movimenta hoje." },
  { title: "Plano de treino", text: "Vocês definem por onde começar e o que acompanhar à medida que você avança." },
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

function StudioMap() {
  const [visible, setVisible] = useState(false);

  return visible ? (
    <iframe className="studio-map" title="Mapa do Espaço Personal em Campinas" src={CLINIC_INFO.mapsEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
  ) : (
    <div className="studio-map map-cover">
      <MapPin size={27} aria-hidden="true" />
      <p>Espaço Personal · Campinas</p>
      <button type="button" className="text-link" onClick={() => setVisible(true)}>Exibir mapa do Google</button>
    </div>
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
          <div className="shell">
            <div className="section-lead">
              <div>
                <p className="eyebrow">Atendimento individual</p>
                <h2 id="services-title">Em que posso ajudar?</h2>
              </div>
              <p className="section-intro">O treino parte do que você consegue fazer hoje e do que quer voltar a fazer, seja subir escadas com mais firmeza ou retomar um esporte.</p>
            </div>
            {sectionPhotos.atendimento && <img className="section-photo service-photo" {...sectionPhotos.atendimento} loading="lazy" />}
            <div className="service-grid">
              {services.map(({ title, text, examples, icon: Icon }) => (
                <article key={title} className="service-card">
                  <Icon size={26} strokeWidth={1.5} aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <p className="service-examples">{examples}</p>
                </article>
              ))}
            </div>
            <a className="text-link section-link" href="#avaliacao">Veja como funciona a avaliação <ArrowDown size={16} aria-hidden="true" /></a>
          </div>
        </section>

        <section className="shell section about" id="trajetoria" aria-labelledby="about-title">
          <div className="about-intro">
            <p className="eyebrow">Sobre a Elaine</p>
            <h2 id="about-title">Prazer, sou Elaine.</h2>
            <p className="bio">Sou profissional de Educação Física e atendo no Espaço Personal, em Campinas, desde {CLINIC_INFO.since}. Meu trabalho é entender o que você precisa recuperar ou melhorar e adaptar o treino conforme você avança.</p>
            {sectionPhotos.trajetoria && <img className="section-photo about-photo" {...sectionPhotos.trajetoria} loading="lazy" />}
            <a className="text-link section-link" href={CLINIC_INFO.instagramUrl} target="_blank" rel="noopener noreferrer">
              Acompanhe meu trabalho no Instagram <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="about-career">
            <h3>Formação e prática</h3>
            <ul className="career-list">
              <li><strong>Educação Física</strong><span>PUC-Campinas</span></li>
              <li><strong>Mestrado em Biomecânica</strong><span>UNICAMP</span></li>
              <li><strong>Especialização em Ortopedia</strong><span>Instituto Israelita de Ensino Albert Einstein</span></li>
              <li><strong>Experiência com recuperação e retorno ao movimento</strong><span>Clínica Cohen, Golden Room e Grupo de Estudos do Joelho do Hospital Israelita Albert Einstein</span></li>
            </ul>
            <details>
              <summary>Formação em Qigong e outras experiências <Plus size={18} aria-hidden="true" /></summary>
              <ul className="career-list more-career">
                <li><strong>{CREDENTIALS[3].title}</strong><span>Estágio em Pequim, na China.</span></li>
                <li><strong>Mentoria com Dr. Moisés Cohen</strong><span>Atuação na equipe da Clínica Cohen durante esse período.</span></li>
              </ul>
            </details>
          </div>
        </section>

        <section className="section first-visit" id="avaliacao" aria-labelledby="visit-title">
          <div className="shell">
            <div className="section-lead">
              <div>
                <p className="eyebrow">Primeiro atendimento</p>
                <h2 id="visit-title">Como funciona a avaliação</h2>
              </div>
              <p className="section-intro">O primeiro encontro ajuda a definir um ponto de partida que faça sentido para a sua rotina e para o seu momento.</p>
            </div>
            <ol className="visit-steps">
              {visitSteps.map(({ title, text }, index) => (
                <li key={title}>
                  <span className="step-number" aria-hidden="true">0{index + 1}</span>
                  <div><h3>{title}</h3><p>{text}</p></div>
                </li>
              ))}
            </ol>
            <div className="visit-followup">
              <div>
                <h3>Quer conversar sobre o seu caso?</h3>
                <EvaluationLink />
              </div>
              <div className="questions">
                <h3>Dúvidas frequentes</h3>
                {questions.map(({ title, text }) => (
                  <details key={title}>
                    <summary>{title} <Plus size={18} aria-hidden="true" /></summary>
                    <p>{text}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section contact" id="localizacao" aria-labelledby="contact-title">
          <div className="shell location-layout">
            <div>
              <p className="eyebrow">Jardim Nossa Senhora Auxiliadora · Campinas</p>
              <h2 id="contact-title">Conheça o Espaço Personal</h2>
              <p className="section-intro">Atendimento presencial e individual com horário marcado. Fale com a Elaine para consultar a disponibilidade.</p>
              <EvaluationLink />
            </div>
            <div className="studio">
              {sectionPhotos.estudio ? (
                <img className="section-photo studio-photo" {...sectionPhotos.estudio} loading="lazy" />
              ) : (
                <StudioMap />
              )}
              <div className="address">
                <MapPin size={22} aria-hidden="true" />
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
          <a href={`${import.meta.env.BASE_URL}politicas.html#termos`}>Termos de uso</a>
          <a href={`${import.meta.env.BASE_URL}politicas.html#privacidade`}>Privacidade e cookies</a>
        </div>
      </footer>
    </>
  );
}

export default App;
