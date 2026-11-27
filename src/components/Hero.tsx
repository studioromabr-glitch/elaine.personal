import { ArrowRight, Award, ShieldCheck, Sparkles } from "lucide-react";
import { CLINIC_INFO } from "../data/clinicData";

export function Hero() {
  const whatsappUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
    CLINIC_INFO.whatsappMessage
  )}`;

  return (
    <section id="inicio" className="relative overflow-hidden py-14 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-12 items-center">
        {/* Coluna de Texto */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#5C6B50]/10 text-[#5C6B50] text-xs font-semibold tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            {CLINIC_INFO.tagline}
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#3E4A36] leading-[1.12]">
            Reabilitação ortopédica e movimento com ciência e acolhimento.
          </h1>

          <p className="text-base sm:text-lg text-[#4A4F46] leading-relaxed max-w-2xl">
            Desde {CLINIC_INFO.since}, o <strong>Espaço Personal Elaine Usberti</strong> em
            Campinas oferece atendimento individualizado para recuperar movimentos,
            autonomia e qualidade de vida — respeitando seus limites e objetivos.
          </p>

          <blockquote className="border-l-2 border-[#5C6B50] pl-4 italic text-[#3E4A36] font-serif-brand text-xl">
            “{CLINIC_INFO.motto}”
          </blockquote>

          <div className="pt-2 flex flex-wrap gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#5C6B50] hover:bg-[#3E4A36] text-white font-medium px-7 py-3.5 rounded-full transition-all shadow-md"
            >
              Agendar Atendimento
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#trajetoria"
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-full border border-[#5C6B50]/40 text-[#3E4A36] hover:bg-[#5C6B50]/10 font-medium transition-all"
            >
              Conhecer Trajetória
            </a>
          </div>

          {/* Selos de Credibilidade */}
          <div className="pt-6 grid grid-cols-2 sm:grid-cols-3 gap-4 border-t border-[#5C6B50]/15">
            <div>
              <p className="font-serif-brand text-2xl font-bold text-[#5C6B50]">+24 anos</p>
              <p className="text-xs text-[#4A4F46]">De dedicação ao atendimento personalizado</p>
            </div>
            <div>
              <p className="font-serif-brand text-2xl font-bold text-[#5C6B50]">UNICAMP & Einstein</p>
              <p className="text-xs text-[#4A4F46]">Mestrado em Biomecânica e Ortopedia</p>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="font-serif-brand text-2xl font-bold text-[#5C6B50]">100% Individual</p>
              <p className="text-xs text-[#4A4F46]">Protocolos baseados em evidência</p>
            </div>
          </div>
        </div>

        {/* Coluna Visual com a Foto da Elaine */}
        <div className="lg:col-span-5 relative">
          <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white bg-[#EFECE4]">
            <img
              src="/images/elaine-perfil.png"
              alt="Elaine Usberti - Especialista em Ortopedia e Biomecânica"
              className="w-full h-[460px] object-cover object-top"
            />
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#2C3526]/90 via-[#2C3526]/50 to-transparent p-6 text-white">
              <p className="font-serif-brand text-2xl font-semibold">Elaine Usberti</p>
              <p className="text-xs text-white/90">
                Mestre em Biomecânica (UNICAMP) • Especialista em Ortopedia (Albert Einstein)
              </p>
            </div>
          </div>

          {/* Card Flutuante */}
          <div className="hidden sm:flex items-center gap-3 bg-white p-4 rounded-2xl shadow-lg border border-[#5C6B50]/15 absolute -bottom-5 -left-6">
            <div className="w-10 h-10 rounded-full bg-[#5C6B50]/15 flex items-center justify-center text-[#5C6B50]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#3E4A36]">Atendimento em Campinas</p>
              <p className="text-[11px] text-[#4A4F46] flex items-center gap-1">
                <Award className="w-3 h-3 text-[#5C6B50]" /> Avaliado 5.0 no Google
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
