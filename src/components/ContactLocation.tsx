import { MapPin, Phone, Mail, Clock, ExternalLink } from "lucide-react";
import { CLINIC_INFO } from "../data/clinicData";

export function ContactLocation() {
  const whatsappUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
    CLINIC_INFO.whatsappMessage
  )}`;

  return (
    <section id="localizacao" className="py-20 bg-white border-t border-[#5C6B50]/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-center">
        {/* Informações de Contato */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#5C6B50]">
              Onde Estamos
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#3E4A36] mt-2">
              Venha conhecer o Espaço Personal
            </h2>
            <p className="text-sm text-[#4A4F46] mt-2">
              Ambiente amplo, equipado e planejado para oferecer atendimento individualizado e
              seguro em Campinas.
            </p>
          </div>

          <div className="space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#5C6B50] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#3E4A36]">{CLINIC_INFO.address}</p>
                <p className="text-[#4A4F46]">{CLINIC_INFO.cityStateZip}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-[#5C6B50] shrink-0" />
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#3E4A36] hover:text-[#5C6B50]"
              >
                {CLINIC_INFO.phoneDisplay} (WhatsApp)
              </a>
            </div>

            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-[#5C6B50] shrink-0" />
              <a
                href={`mailto:${CLINIC_INFO.email}`}
                className="text-[#4A4F46] hover:text-[#5C6B50]"
              >
                {CLINIC_INFO.email}
              </a>
            </div>

            <div className="flex items-center gap-3">
              <svg
                className="w-5 h-5 text-[#5C6B50] shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
              <a
                href={CLINIC_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#4A4F46] hover:text-[#5C6B50]"
              >
                {CLINIC_INFO.instagram}
              </a>
            </div>

            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-[#5C6B50] shrink-0" />
              <p className="text-[#4A4F46]">Atendimento com horário agendado (a partir das 06h)</p>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#5C6B50] hover:bg-[#3E4A36] text-white text-sm font-medium px-6 py-3 rounded-full transition-all"
            >
              Falar no WhatsApp
            </a>
            <a
              href={CLINIC_INFO.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#5C6B50]/30 text-[#3E4A36] hover:bg-[#F6F3EC] text-sm font-medium px-5 py-3 rounded-full transition-all"
            >
              Abrir no Google Maps
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Mapa Incorporado */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl overflow-hidden border border-[#5C6B50]/20 shadow-md h-[380px] bg-[#EFECE4]">
            <iframe
              title="Localização Elaine Usberti Espaço Personal"
              src={CLINIC_INFO.mapsEmbedUrl}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}