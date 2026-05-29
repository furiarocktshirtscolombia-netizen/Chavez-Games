import React from 'react';
import { Milestone, Rocket, DollarSign, Users } from 'lucide-react';

export function RoadmapScreen() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12 text-[#1F2937]">
      <div className="bg-[#FF6B6B] border-4 border-[#1F2937] p-6 shadow-[8px_8px_0px_0px_#1F2937] rounded-xl">
        <h2 className="text-3xl font-black text-white italic tracking-tighter uppercase mb-1">Roadmap</h2>
        <p className="text-[#FFE66D] font-bold uppercase">Planificación Estratégica</p>
      </div>

      <div className="space-y-6">
        
        <div className="bg-white border-4 border-[#1F2937] p-6 shadow-[8px_8px_0px_0px_#1F2937] rounded-xl relative">
          <div className="absolute -left-6 top-6 bg-[#FFE66D] p-2 border-4 border-[#1F2937] rounded-full hidden md:block shadow-[4px_4px_0px_0px_#1F2937]">
            <Milestone className="w-6 h-6 text-[#1F2937]" />
          </div>
          <h3 className="text-xl font-black text-[#1F2937] border-b-4 border-[#FFE66D] pb-2 mb-4 uppercase tracking-wide">Fase 1: MVP Educativo</h3>
          <p className="text-[#1F2937]/70 font-bold mb-4">Objetivo: Validar retención y el sistema de feedback pedagógico.</p>
          <ul className="list-disc list-inside text-[#1F2937] space-y-2 font-bold ml-2">
            <li>Motor central con "Essayer encore".</li>
            <li>Soporte de TTS (Text to Speech) y Web Audio.</li>
            <li>Pestaña "Apprendre" interactiva.</li>
            <li>Estética colorida atractiva para Gen-Z.</li>
          </ul>
        </div>

        <div className="bg-white border-4 border-[#1F2937] p-6 shadow-[8px_8px_0px_0px_#1F2937] rounded-xl relative">
          <div className="absolute -left-6 top-6 bg-[#4ECDC4] p-2 border-4 border-[#1F2937] rounded-full hidden md:block shadow-[4px_4px_0px_0px_#1F2937]">
            <Users className="w-6 h-6 text-[#1F2937]" />
          </div>
          <h3 className="text-xl font-black text-[#1F2937] border-b-4 border-[#4ECDC4] pb-2 mb-4 uppercase tracking-wide">Fase 2: Retención</h3>
          <ul className="list-disc list-inside text-[#1F2937] space-y-2 font-bold ml-2">
            <li>Integración Gemini AI de generación procedural.</li>
            <li>Repetición espaciada en base de datos.</li>
            <li>Ligas y ranking semanal.</li>
          </ul>
        </div>

        <div className="bg-white border-4 border-[#1F2937] p-6 shadow-[8px_8px_0px_0px_#1F2937] rounded-xl relative">
          <div className="absolute -left-6 top-6 bg-[#6EEB83] p-2 border-4 border-[#1F2937] rounded-full hidden md:block shadow-[4px_4px_0px_0px_#1F2937]">
            <Rocket className="w-6 h-6 text-[#1F2937]" />
          </div>
          <h3 className="text-xl font-black text-[#1F2937] border-b-4 border-[#6EEB83] pb-2 mb-4 uppercase tracking-wide">Fase 3: Expansión Global</h3>
          
          <div className="bg-[#F8FAFC] p-4 border-4 border-[#1F2937] rounded-xl mt-6">
            <h4 className="flex items-center gap-2 font-black text-[#1F2937] mb-4 uppercase">
              <DollarSign className="w-5 h-5 text-[#6EEB83]" /> Monetización Ética
            </h4>
            <div className="space-y-4 text-[#1F2937] font-bold">
              <div>
                <strong className="text-[#4ECDC4] text-lg uppercase block">1. Freemium Total</strong>
                Educación 100% accesible sin muros de pago.
              </div>
              <div className="bg-white border-2 border-[#1F2937] p-4 rounded-xl shadow-[4px_4px_0px_0px_#1F2937] mt-3">
                <strong className="text-[#FF6B6B] uppercase text-lg block mb-2">Chrono-Pass Plus</strong>
                <ul className="list-disc list-inside space-y-1 text-[#1F2937]">
                  <li>0 anuncios.</li>
                  <li>Avatares exclusivos.</li>
                  <li>Estadísticas de IA detalladas de aprendizaje.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
