import { Activity } from "lucide-react";
import { SPECIALTIES } from "../data/clinicData";

export function Specialties() {
  return (
    <section id="especialidades" className="py-20 bg-white border-y border-[#5C6B50]/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-14">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#5C6B50]">
            Áreas de Atuação
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-[#3E4A36] mt-2">
            Cuidado especializado para cada fase da sua recuperação
          </h2>
          <p className="text-[#4A4F46] mt-3">
            Cada pessoa possui uma história clínica única. Os programas são estruturados de
            forma individualizada, unindo avaliação biomecânica e acompanhamento próximo.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SPECIALTIES.map((item) => (
            <div
              key={item.title}
              className="group p-7 rounded-2xl bg-[#F6F3EC]/70 hover:bg-[#F6F3EC] border border-[#5C6B50]/15 hover:border-[#5C6B50]/40 transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#5C6B50]/10 text-[#5C6B50]">
                  {item.tag}
                </span>
                <Activity className="w-5 h-5 text-[#5C6B50]/70 group-hover:text-[#5C6B50] transition-colors" />
              </div>
              <h3 className="text-2xl font-semibold text-[#3E4A36] mb-2">{item.title}</h3>
              <p className="text-sm text-[#4A4F46] leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
