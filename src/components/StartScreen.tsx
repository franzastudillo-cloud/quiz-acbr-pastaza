import React from 'react';
import { ArrowRight, CheckCircle2, Award, Sparkles, Building2, BookCheck, ShieldCheck, Clock, Zap } from 'lucide-react';
import { Logo } from './Logo';

interface StartScreenProps {
  onStart: () => void;
  onOpenGuide: () => void;
  scholarshipText: string;
}

export const StartScreen: React.FC<StartScreenProps> = ({
  onStart,
  onOpenGuide,
}) => {
  return (
    <div className="py-2 animate-fade-in relative z-10">
      {/* Top Brand Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 p-4 md:p-5 rounded-2xl bg-gradient-to-r from-[#0b192c]/90 via-[#0f233d]/80 to-[#060d1a]/90 border border-sky-500/30 backdrop-blur-md shadow-xl">
        <Logo variant="card" size="lg" />

        <div className="text-right flex flex-col items-end gap-1.5">
          <div className="inline-flex items-center gap-1.5 bg-gradient-to-r from-amber-500/20 to-emerald-500/20 border border-amber-400/40 px-3.5 py-1 rounded-full text-[11px] font-extrabold text-amber-300 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            <span>Sede Oficial • ACBR Pastaza</span>
          </div>
          <a
            href="https://acbirpastaza.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-sky-300 hover:text-white font-bold flex items-center gap-1.5 transition underline underline-offset-4"
          >
            <span>🌐 Portal Oficial:</span>
            <span className="font-mono text-white">acbirpastaza.com</span>
          </a>
          <p className="text-[11px] text-slate-300">
            Atención Directa: <span className="text-emerald-400 font-mono font-bold">+593 96 734 9504</span>
          </p>
        </div>
      </div>

      {/* Main Title Section */}
      <div className="text-center sm:text-left mb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-sky-500/15 border border-sky-400/30 text-sky-300 text-xs font-black uppercase tracking-wider mb-3">
          <Zap className="w-3.5 h-3.5 text-amber-400" />
          <span>Diagnóstico de Conocimiento Inmobiliario 2026</span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight mb-4 text-white tracking-tight">
          🏠 ¡Pon a prueba tus <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-emerald-300 to-sky-300">conocimientos inmobiliarios</span>!
        </h1>

        <p className="text-slate-200 text-base md:text-lg leading-relaxed max-w-3xl">
          Demuestra cuánto sabes sobre <strong>ventas, captación, avalúos comerciales, UAFE y leyes de bienes raíces en Ecuador</strong>. Al finalizar recibirás tu <strong>Certificado Digital Oficial</strong> y accederás a una <strong>beca o descuento gremial</strong> asignada según tu resultado.
        </p>
      </div>

      {/* Feature Highlights Grid with Vibrant Colors */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mb-8">
        {/* Card 1: Avalúos & Leyes */}
        <div className="group relative rounded-2xl p-4 bg-gradient-to-br from-[#102a43]/90 to-[#0b192c]/90 border border-sky-500/30 hover:border-sky-400 transition-all duration-300 hover:-translate-y-1 shadow-lg hover:shadow-sky-500/20">
          <div className="w-10 h-10 rounded-xl bg-sky-500/20 border border-sky-400/40 text-sky-300 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
            <BookCheck className="w-5 h-5" />
          </div>
          <h4 className="text-sm font-extrabold text-white mb-1 flex items-center gap-1.5">
            <span>Avalúos & Leyes</span>
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed">
            Ley de 1984, cobro legal de honorarios, normativa UAFE y levantamiento de gravámenes.
          </p>
        </div>

        {/* Card 2: Ventas & Marketing */}
        <div className="group relative rounded-2xl p-4 bg-gradient-to-br from-[#063327]/90 to-[#0b192c]/90 border border-emerald-500/30 hover:border-emerald-400 transition-all duration-300 hover:-translate-y-1 shadow-lg hover:shadow-emerald-500/20">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
            <Building2 className="w-5 h-5" />
          </div>
          <h4 className="text-sm font-extrabold text-white mb-1 flex items-center gap-1.5">
            <span>Ventas & Cierre</span>
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed">
            Estrategias de captación, negociación de propiedades y fidelización de compradores.
          </p>
        </div>

        {/* Card 3: Beca & Certificado */}
        <div className="group relative rounded-2xl p-4 bg-gradient-to-br from-[#382306]/90 to-[#0b192c]/90 border border-amber-500/30 hover:border-amber-400 transition-all duration-300 hover:-translate-y-1 shadow-lg hover:shadow-amber-500/20">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/40 text-amber-300 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
            <Award className="w-5 h-5" />
          </div>
          <h4 className="text-sm font-extrabold text-white mb-1 flex items-center gap-1.5">
            <span>Certificado + Beca</span>
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed">
            Obtén tu diploma digital de ACBR Pastaza y reclama el beneficio asignado a tu puntaje.
          </p>
        </div>
      </div>

      {/* Big Action Call-to-Action Box */}
      <div className="p-6 md:p-8 rounded-2xl bg-gradient-to-r from-sky-950/80 via-[#0b2545]/90 to-emerald-950/80 border-2 border-amber-400/50 shadow-2xl relative overflow-hidden mb-6 text-center sm:text-left">
        {/* Glow ambient */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 relative z-10">
          <div>
            <span className="text-[11px] font-black tracking-widest text-amber-300 uppercase block mb-1">
              ⚡ ACCESO LIBRE Y GRATUITO
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              ¿Listo para descubrir tu nivel como Corredor Inmobiliario?
            </h3>
            <p className="text-xs sm:text-sm text-slate-200 mt-1 max-w-xl">
              10 preguntas dinámicas • Sin registro previo para comenzar • Informe pericial de aciertos
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto shrink-0">
            <button
              onClick={onStart}
              className="w-full sm:w-auto bg-gradient-to-r from-amber-400 via-amber-300 to-emerald-400 hover:from-amber-300 hover:to-emerald-300 active:scale-95 text-slate-950 font-black py-4 px-8 rounded-xl shadow-[0_0_30px_rgba(251,191,36,0.4)] transition-all transform hover:-translate-y-1 flex items-center justify-center gap-3 text-base md:text-lg cursor-pointer"
            >
              <span>¡EMPEZAR EL RETO AHORA!</span>
              <ArrowRight className="w-5 h-5 text-slate-950" />
            </button>

            <button
              onClick={onOpenGuide}
              className="w-full sm:w-auto bg-slate-900/80 hover:bg-slate-800 text-slate-200 hover:text-white font-bold py-4 px-5 rounded-xl border border-slate-700/80 transition text-xs sm:text-sm flex items-center justify-center gap-1.5"
            >
              <span>Ver Guía Normativa</span>
            </button>
          </div>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 md:gap-6 text-xs text-slate-300 pt-2 border-t border-slate-800/80">
        <span className="flex items-center gap-1.5">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>10 Preguntas Seleccionadas</span>
        </span>
        <span className="flex items-center gap-1.5">
          <Clock className="w-4 h-4 text-sky-400" />
          <span>Toma solo 3 minutos</span>
        </span>
        <span className="flex items-center gap-1.5">
          <Award className="w-4 h-4 text-amber-400" />
          <span>Certificado Digital Inmediato</span>
        </span>
        <span className="flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>Aval Oficial ACBR Pastaza</span>
        </span>
      </div>
    </div>
  );
};
