import React, { useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, FileText, ShieldAlert, Award, MessageCircle, HelpCircle } from 'lucide-react';

interface AIAdvisorProps {
  userScore?: number;
  userSegment?: string;
  userName?: string;
  userCity?: string;
}

interface FAQItem {
  id: number;
  question: string;
  category: string;
  answer: string;
}

const FAQ_LIST: FAQItem[] = [
  {
    id: 1,
    category: 'Formación y Licencia',
    question: '¿Cuáles son los requisitos para obtener la Licencia CBR en Ecuador?',
    answer: 'Para obtener la Licencia Profesional de Corredor de Bienes Raíces (CBR) debes aprobar el programa de formación profesional avalado por una asociación gremial reconocida (como ACBR Pastaza), contar con título de bachiller o superior, carecer de inhabilidades legales y registrar formalmente tu credencial gremial conforme lo estipula la Ley de Corredores de Bienes Raíces.',
  },
  {
    id: 2,
    category: 'Normativa UAFE',
    question: '¿Qué sanciones impone la UAFE al corredor que no reporte transacciones?',
    answer: 'Según la Ley Orgánica de Prevención de Lavado de Activos, las inmobiliarias y corredores son Sujetos Obligados. La falta de debida diligencia o la omisión en el reporte de operaciones individuales de $10,000 USD o más, así como de Operaciones Sospechosas (ROS), acarrea clausuras, fuertes multas pecuniarias e incluso investigaciones penales.',
  },
  {
    id: 3,
    category: 'Honorarios y Contratos',
    question: '¿Cómo asegurar el cobro de la comisión de corretaje ante la ley?',
    answer: 'Es indispensable suscribir siempre un Contrato de Corretaje o Autorización de Intermediación por escrito antes de promocionar el inmueble. La Ley de Corredores (Art. 3) otorga derecho de acción y cobro judicial únicamente a los profesionales con Licencia Profesional vigente.',
  },
  {
    id: 4,
    category: 'Trámites Notariales',
    question: '¿Qué diferencia legal hay entre una Promesa de Compraventa y la Escritura?',
    answer: 'La Promesa de Compraventa es un acuerdo preliminar donde las partes se obligan recíprocamente a celebrar la venta definitiva fijando precio y plazo. La Escritura Pública Definitiva ante Notario es el instrumento que solemniza la transferencia de dominio, la cual se perfecciona legalmente tras su inscripción en el Registro de la Propiedad del cantón.',
  },
];

export const AIAdvisor: React.FC<AIAdvisorProps> = ({
  userName,
}) => {
  const [openId, setOpenId] = useState<number | null>(1);

  const toggleFAQ = (id: number) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="bg-[#0b192c] border border-slate-700/80 rounded-2xl p-5 md:p-6 shadow-xl my-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center text-white shadow-lg">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-white text-base">Consultas Legales y Vocacionales Frecuentes</h3>
              <span className="bg-sky-500/20 text-sky-300 text-[10px] font-extrabold px-2 py-0.5 rounded border border-sky-400/30">
                Normativa Ecuador
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Respuestas oficiales de ACBR Pastaza basadas en la Ley de Corredores de 1984 y normas UAFE
            </p>
          </div>
        </div>
      </div>

      {userName && (
        <div className="mb-4 text-xs text-slate-300 bg-sky-950/40 border border-sky-800/40 rounded-xl p-3 flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-sky-400 shrink-0" />
          <span>
            Hola <b>{userName}</b>, aquí tienes las respuestas directas a las dudas más importantes del sector inmobiliario:
          </span>
        </div>
      )}

      {/* Accordion Questions */}
      <div className="space-y-3">
        {FAQ_LIST.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div
              key={faq.id}
              className={`border rounded-xl transition-all overflow-hidden ${
                isOpen
                  ? 'bg-[#060d1a] border-sky-500/50 shadow-md'
                  : 'bg-[#0f233d]/50 border-slate-800 hover:border-slate-700'
              }`}
            >
              <button
                type="button"
                onClick={() => toggleFAQ(faq.id)}
                className="w-full p-3.5 md:p-4 text-left flex items-center justify-between gap-3 cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-lg bg-sky-500/20 text-sky-300 text-xs font-bold flex items-center justify-center shrink-0">
                    {faq.id}
                  </span>
                  <div>
                    <span className="text-[10px] font-extrabold text-sky-400 uppercase tracking-wider block mb-0.5">
                      {faq.category}
                    </span>
                    <span className="text-xs md:text-sm font-bold text-white leading-snug">
                      {faq.question}
                    </span>
                  </div>
                </div>
                <div className="text-slate-400 p-1">
                  {isOpen ? <ChevronUp className="w-4 h-4 text-sky-400" /> : <ChevronDown className="w-4 h-4" />}
                </div>
              </button>

              {isOpen && (
                <div className="px-4 pb-4 pt-1 text-xs md:text-sm text-slate-300 border-t border-slate-800/60 leading-relaxed animate-fade-in">
                  <p className="p-3 bg-[#0b192c] rounded-lg border border-slate-800/80 text-slate-200">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-5 pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
        <span className="flex items-center gap-1.5">
          <Award className="w-4 h-4 text-emerald-400" />
          Aval oficial de ACBR Pastaza (Asociación de Corredores de Bienes Raíces)
        </span>
        <a
          href="https://wa.me/593967349504?text=Hola%20ACBR%20Pastaza,%20tengo%20una%20consulta%20adicional%20sobre%20el%20curso%20y%20la%20Licencia%20Profesional."
          target="_blank"
          rel="noopener noreferrer"
          className="text-sky-400 hover:text-sky-300 font-bold flex items-center gap-1 transition"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          ¿Tienes otra duda? Preguntar a un Asesor Humano
        </a>
      </div>
    </div>
  );
};
