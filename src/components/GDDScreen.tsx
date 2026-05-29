import React from 'react';

export function GDDScreen() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12 text-[#1F2937]">
      <div className="bg-[#4ECDC4] border-4 border-[#1F2937] p-6 shadow-[8px_8px_0px_0px_#1F2937] rounded-xl flex flex-col gap-2">
        <h2 className="text-3xl font-black text-[#1F2937] italic tracking-tighter uppercase mb-1">Doc de Design</h2>
        <p className="text-white font-bold uppercase">Chrono Voyage: Le Passé Composé</p>
      </div>

      <section className="bg-white border-4 border-[#1F2937] p-6 shadow-[8px_8px_0px_0px_#1F2937] rounded-xl">
        <h3 className="text-xl font-black text-[#1F2937] border-b-4 border-[#FFE66D] pb-2 mb-4 uppercase italic">1. Concepto y Visión</h3>
        <p className="text-[#1F2937] leading-relaxed mb-4">
          <strong className="text-[#4ECDC4]">Objetivo Pedagógico:</strong> Dominar el Passé Composé para estudiantes nivel A1 (18-24 años).<br/>
          <strong className="text-[#4ECDC4]">Core Loop:</strong> Resolver micro-desafíos gramaticales rápidos → Ganar XP/Monedas → Desbloquear historia.<br/>
          <strong className="text-[#4ECDC4]">Estética:</strong> Estilo moderno colorido con bordes gruesos, amigable e inspirada en neurociencia de aprendizaje.
        </p>
      </section>

      <section className="bg-white border-4 border-[#1F2937] p-6 shadow-[8px_8px_0px_0px_#1F2937] rounded-xl">
        <h3 className="text-xl font-black text-[#1F2937] border-b-4 border-[#FFE66D] pb-2 mb-4 uppercase italic">2. Narrativa JxJ (Jugador vs Juego)</h3>
        <p className="text-[#1F2937] leading-relaxed font-bold">
          El universo está sufriendo "Anomalías Temporales" donde los recuerdos de la historia francófona se están borrando. El jugador es un <strong className="text-[#FF6B6B]">Crononauta</strong> reclutado para viajar y reconstruir la línea temporal francesa reconstruyendo oraciones en el pasado.
        </p>
      </section>

      <section className="bg-[#F8FAFC] border-4 border-[#1F2937] shadow-[8px_8px_0px_0px_#1F2937] rounded-xl p-6">
        <h3 className="text-xl font-black text-[#1F2937] border-b-4 border-[#FFE66D] pb-2 mb-4 uppercase italic">3. Mecánicas Principales</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-4 border-2 border-[#1F2937] rounded-xl">
            <h4 className="text-[#4ECDC4] font-black mb-2 uppercase">Refuerzo Positivo</h4>
            <p className="text-sm text-[#1F2937] font-bold">Audio TTS para pronunciación, recompensas visuales, y mensajes motivadores.</p>
          </div>
          <div className="bg-white p-4 border-2 border-[#1F2937] rounded-xl">
            <h4 className="text-[#FF6B6B] font-black mb-2 uppercase">Aprendizaje del Error</h4>
            <p className="text-sm text-[#1F2937] font-bold">Explicación gramatical del error con opción para intentar nuevamente ("Essayer encore").</p>
          </div>
          <div className="bg-white p-4 border-2 border-[#1F2937] rounded-xl">
            <h4 className="text-[#FFE66D] font-black mb-2 uppercase">Rachas de Energía</h4>
            <p className="text-sm text-[#1F2937] font-bold">Responder correctamente activa multiplicadores de XP.</p>
          </div>
          <div className="bg-white p-4 border-2 border-[#1F2937] rounded-xl">
            <h4 className="text-[#6EEB83] font-black mb-2 uppercase">Sistema de Vidas</h4>
            <p className="text-sm text-[#1F2937] font-bold">3 corazones por partida. Un error resta un corazón para generar tensión sin castigar.</p>
          </div>
        </div>
      </section>

      <section className="bg-[#FFE66D] border-4 border-[#1F2937] p-6 shadow-[8px_8px_0px_0px_#1F2937] rounded-xl">
        <h3 className="text-xl font-black text-[#1F2937] border-b-4 border-[#1F2937] pb-2 mb-4 uppercase italic">4. Psicología de Retención</h3>
        <ul className="space-y-4 text-[#1F2937] font-bold">
          <li className="flex gap-2 items-start"><span className="text-[#1F2937]">▶</span> <strong>Efecto de Proximidad:</strong> Barras de XP siempre visibles y a punto de llenarse al terminar una sesión corta.</li>
          <li className="flex gap-2 items-start"><span className="text-[#1F2937]">▶</span> <strong>Feedback Inmediato:</strong> Reducir la fricción con botones grandes, audio instantáneo y colores vibrantes.</li>
          <li className="flex gap-2 items-start"><span className="text-[#1F2937]">▶</span> <strong>Aversión a la Pérdida:</strong> Sistema de rachas (Streaks). Mantener la racha protege el progreso.</li>
        </ul>
      </section>
      
      <section className="bg-white border-4 border-[#1F2937] p-6 shadow-[8px_8px_0px_0px_#1F2937] rounded-xl">
        <h3 className="text-xl font-black text-[#1F2937] border-b-4 border-[#FFE66D] pb-2 mb-4 uppercase italic">5. Árbol de Aprendizaje</h3>
        <div className="space-y-3 font-bold">
          <div className="flex items-center gap-4 bg-[#F8FAFC] p-3 border-2 border-[#1F2937] rounded-xl"><div className="w-8 h-8 bg-[#6EEB83] text-[#1F2937] border-2 border-[#1F2937] rounded flex items-center justify-center font-black shrink-0">1</div> <span className="text-[#1F2937] text-sm">Auxiliar AVOIR + Verbos regulares</span></div>
          <div className="flex items-center gap-4 bg-[#F8FAFC] p-3 border-2 border-[#1F2937] rounded-xl"><div className="w-8 h-8 bg-[#4ECDC4] text-[#1F2937] border-2 border-[#1F2937] rounded flex items-center justify-center font-black shrink-0">2</div> <span className="text-[#1F2937] text-sm">Auxiliar AVOIR + Participios irregulares</span></div>
          <div className="flex items-center gap-4 bg-[#F8FAFC] p-3 border-2 border-[#1F2937] rounded-xl"><div className="w-8 h-8 bg-[#FFE66D] text-[#1F2937] border-2 border-[#1F2937] rounded flex items-center justify-center font-black shrink-0">3</div> <span className="text-[#1F2937] text-sm">Auxiliar ÊTRE + Verbos de movimiento</span></div>
          <div className="flex items-center gap-4 bg-[#F8FAFC] p-3 border-2 border-[#1F2937] rounded-xl"><div className="w-8 h-8 bg-[#FF6B6B] text-white border-2 border-[#1F2937] rounded flex items-center justify-center font-black shrink-0">4</div> <span className="text-[#1F2937] text-sm">Concordancia de participios con ÊTRE</span></div>
        </div>
      </section>
    </div>
  );
}
