import React from 'react';
import { MessageCircle, ArrowLeft } from 'lucide-react';
import { Logo } from './Logo';

interface HeaderProps {
  currentView: 'quiz' | 'crm' | 'ai';
  onSelectView: (view: 'quiz' | 'crm' | 'ai') => void;
  onRequestCRM: () => void;
  onOpenGuide: () => void;
  scholarshipText: string;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onSelectView,
}) => {
  return (
    <header className="w-full max-w-4xl mx-auto mb-6 flex flex-wrap items-center justify-between gap-4 relative z-10">
      {/* Official ACBR Pastaza Logo & Badge */}
      <div className="flex items-center gap-3">
        <Logo variant="card" size="md" />

        <div className="hidden sm:flex bg-[#0f233d]/80 backdrop-blur-md border border-sky-400/30 px-3.5 py-1.5 rounded-full items-center gap-2 shadow-lg shadow-sky-950/40">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-sky-300 text-[11px] font-black tracking-wider uppercase">
            RETO INMOBILIARIO ECUADOR
          </span>
        </div>
      </div>

      {/* Navigation & Action pills */}
      <div className="flex items-center gap-2.5 text-xs font-bold">
        {/* Direct WhatsApp pill with +593 96 734 9504 */}
        <a
          href="https://wa.me/593967349504?text=Hola%20ACBR%20Pastaza%2C%20deseo%20informaci%C3%B3n%20sobre%20el%20Reto%20Inmobiliario"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-emerald-600/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 px-3.5 py-2 rounded-xl flex items-center gap-2 transition backdrop-blur-sm shadow-md hover:scale-105 active:scale-95"
          title="WhatsApp Oficial: +593 96 734 9504"
        >
          <MessageCircle className="w-4 h-4 text-emerald-400" />
          <span className="font-mono tracking-tight font-bold">096 734 9504</span>
        </a>

        {/* Official Website link */}
        <a
          href="https://acbirpastaza.com"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-sky-600/20 hover:bg-sky-500/30 text-sky-200 border border-sky-400/30 px-3.5 py-2 rounded-xl flex items-center gap-2 transition backdrop-blur-sm shadow-md hover:scale-105 active:scale-95"
          title="Visitar Portal Web Oficial: acbirpastaza.com"
        >
          <span className="text-sm">🌐</span>
          <span className="font-semibold hidden sm:inline">acbirpastaza.com</span>
        </a>

        {/* If in CRM view, show exit button */}
        {currentView === 'crm' && (
          <button
            onClick={() => onSelectView('quiz')}
            className="bg-sky-600 hover:bg-sky-500 text-white px-3.5 py-2 rounded-xl border border-sky-400 flex items-center gap-1.5 shadow-lg font-bold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Volver al Reto</span>
          </button>
        )}
      </div>
    </header>
  );
};
