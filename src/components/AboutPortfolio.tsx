import { GraduationCap, Briefcase, CheckCircle2 } from "lucide-react";
import { CREDENTIALS, PORTFOLIO_ITEMS } from "../data/clinicData";

export function AboutPortfolio() {
  return (
    <section id="trajetoria" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-20">
        {/* Bloco 1: História & Formação */}
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-28">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#5C6B50]">
              Sobre Elaine Usberti
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#3E4A36]">
              Uma trajetória guiada pela ciência, pesquisa e cuidado humano
            </h2>
            <p className="text-sm sm:text-base text-[#4A4F46] leading-relaxed">
              Profissional de Educação Física formada pela PUC-Campinas, com Mestrado em
              Biomecânica pela UNICAMP e especialização em Ortopedia pelo Instituto Israelita
              de Ensino Albert Einstein.
            </p>
            <p className="text-sm sm:text-base text-[#4A4F46] leading-relaxed">
              Ao longo da carreira, atuou ao lado de grandes referências da ortopedia nacional e
              internacional — trazendo toda essa bagagem clínica para o atendimento acolhedor e
              individualizado em seu estúdio em Campinas desde 2001.
            </p>
          </div>

          {/* Linha do Tempo Acadêmica e Clínica */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2 text-[#5C6B50] font-semibold text-sm mb-2">
              <GraduationCap className="w-5 h-5" />
              Formação & Qualificações
            </div>

            {CREDENTIALS.map((cred) => (
              <div
                key={cred.title}
                className="bg-white p-6 rounded-2xl border border-[#5C6B50]/15 shadow-xs flex gap-4"
              >
                <CheckCircle2 className="w-5 h-5 text-[#5C6B50] shrink-0 mt-1" />
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#5C6B50]">
                    {cred.period}
                  </span>
                  <h3 className="text-xl font-semibold text-[#3E4A36] mt-0.5">{cred.title}</h3>
                  <p className="text-sm text-[#4A4F46] mt-1 leading-relaxed">{cred.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bloco 2: Portfólio & Vivências Clínicas */}
        <div className="pt-8 border-t border-[#5C6B50]/15">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#5C6B50]">
                <Briefcase className="w-3.5 h-3.5" />
                Portfólio & Experiência Prática
              </span>
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#3E4A36] mt-2">
                Vivência em centros de referência
              </h2>
            </div>
            <p className="text-sm text-[#4A4F46] max-w-md">
              Experiências hospitalares, grupos de estudo e formação internacional aplicadas à
              rotina de cada aluno e paciente.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {PORTFOLIO_ITEMS.map((item) => (
              <article
                key={item.title}
                className="bg-white rounded-2xl overflow-hidden border border-[#5C6B50]/15 shadow-xs flex flex-col"
              >
                <div className="h-52 bg-[#EFECE4] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5C6B50]">
                      {item.category}
                    </span>
                    <h3 className="text-xl font-semibold text-[#3E4A36] mt-1">{item.title}</h3>
                    <p className="text-xs font-medium text-[#5C6B50] mt-1">{item.institution}</p>
                    <p className="text-sm text-[#4A4F46] mt-3 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
