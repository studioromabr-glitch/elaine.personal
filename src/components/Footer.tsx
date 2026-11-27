import { CLINIC_INFO } from "../data/clinicData";

export function Footer() {
  return (
    <footer className="bg-[#3E4A36] text-white/90 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <p className="font-serif-brand text-2xl font-semibold text-white">
            elaine usberti
          </p>
          <p className="text-xs tracking-[0.2em] uppercase text-white/75 mt-0.5">
            {CLINIC_INFO.subtitle} — {CLINIC_INFO.tagline}
          </p>
        </div>

        <p className="text-xs text-white/70 text-center md:text-right">
          © {new Date().getFullYear()} Elaine Usberti Espaço Personal. Todos os direitos reservados.
          <br />
          {CLINIC_INFO.address} • Campinas - SP
        </p>
      </div>
    </footer>
  );
}
