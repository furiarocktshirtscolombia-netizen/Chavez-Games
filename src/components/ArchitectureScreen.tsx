import React from 'react';
import { Database, Smartphone, Cloud, Lock } from 'lucide-react';

export function ArchitectureScreen() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12 text-[#1F2937]">
      <div className="bg-[#FFE66D] border-4 border-[#1F2937] p-6 shadow-[8px_8px_0px_0px_#1F2937] rounded-xl">
        <h2 className="text-3xl font-black text-[#1F2937] italic tracking-tighter uppercase mb-1">Arquitectura</h2>
        <p className="text-[#1F2937]/70 font-bold uppercase">Stack y Flujo de Datos Requerido</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        <section className="bg-white border-4 border-[#1F2937] p-6 shadow-[8px_8px_0px_0px_#1F2937] rounded-xl">
          <div className="flex items-center gap-3 mb-4 border-b-4 border-[#4ECDC4] pb-3">
            <Smartphone className="w-8 h-8 text-[#4ECDC4]" />
            <h3 className="text-xl font-black text-[#1F2937] uppercase">Frontend</h3>
          </div>
          <ul className="space-y-4 text-[#1F2937] font-bold">
            <li className="flex gap-2 items-start"><span className="text-[#4ECDC4] mt-1">▶</span> <span><strong>React Native (Expo):</strong> Build ágil para iOS y Android compartiendo código.</span></li>
            <li className="flex gap-2 items-start"><span className="text-[#4ECDC4] mt-1">▶</span> <span><strong>Zustand:</strong> Estado global ligero (progreso, XP).</span></li>
            <li className="flex gap-2 items-start"><span className="text-[#4ECDC4] mt-1">▶</span> <span><strong>Web Speech API:</strong> Text-To-Speech nativo para pronunciaciones en francés de alta fidelidad.</span></li>
            <li className="flex gap-2 items-start"><span className="text-[#4ECDC4] mt-1">▶</span> <span><strong>Web Audio API:</strong> Sintetizador retro incorporado para efectos de sonido sin dependencias masivas.</span></li>
          </ul>
        </section>

        <section className="bg-white border-4 border-[#1F2937] p-6 shadow-[8px_8px_0px_0px_#1F2937] rounded-xl">
          <div className="flex items-center gap-3 mb-4 border-b-4 border-[#6EEB83] pb-3">
            <Cloud className="w-8 h-8 text-[#6EEB83]" />
            <h3 className="text-xl font-black text-[#1F2937] uppercase">Backend</h3>
          </div>
          <ul className="space-y-4 text-[#1F2937] font-bold">
            <li className="flex gap-2 items-start"><span className="text-[#6EEB83] mt-1">▶</span> <span><strong>Firebase BaaS:</strong> Minimiza DevOps.</span></li>
            <li className="flex gap-2 items-start"><span className="text-[#6EEB83] mt-1">▶</span> <span><strong>Cloud Functions:</strong> Lógica segura de recompensas.</span></li>
            <li className="flex gap-2 items-start"><span className="text-[#6EEB83] mt-1">▶</span> <span><strong>Gemini API:</strong> Algoritmo Adaptativo para generar oraciones enfocadas en las debilidades gramaticales del alumno.</span></li>
          </ul>
        </section>

        <section className="bg-white border-4 border-[#1F2937] p-6 shadow-[8px_8px_0px_0px_#1F2937] rounded-xl">
          <div className="flex items-center gap-3 mb-4 border-b-4 border-[#FF6B6B] pb-3">
            <Database className="w-8 h-8 text-[#FF6B6B]" />
            <h3 className="text-xl font-black text-[#1F2937] uppercase">Base de Datos</h3>
          </div>
          <p className="text-[#1F2937]/70 text-sm mb-3 font-bold">Modelado de colecciones (Firestore):</p>
          <div className="bg-[#F8FAFC] p-4 border-2 border-[#1F2937] rounded-lg font-mono text-sm text-[#1F2937] overflow-x-auto">
            <span className="text-[#FF6B6B] font-bold">/users</span>/user_id<br/>
             ├─ xp: int<br/>
             ├─ streak: int<br/>
             ├─ audio_enabled: boolean<br/>
             └─ <span className="text-[#FF6B6B] font-bold">/progress</span>/verb_id<br/>
                 ├─ mastery: float (0.0 a 1.0)<br/>
                 └─ fails: int<br/>
          </div>
        </section>

        <section className="bg-white border-4 border-[#1F2937] p-6 shadow-[8px_8px_0px_0px_#1F2937] rounded-xl">
          <div className="flex items-center gap-3 mb-4 border-b-4 border-[#1F2937] pb-3">
            <Lock className="w-8 h-8 text-[#1F2937]" />
            <h3 className="text-xl font-black text-[#1F2937] uppercase">Seguridad</h3>
          </div>
          <ul className="space-y-4 text-[#1F2937] font-bold">
            <li className="flex gap-2 items-start"><span className="text-[#1F2937] mt-1">▶</span> <span><strong>Firebase Auth:</strong> Social Login indispensable.</span></li>
            <li className="flex gap-2 items-start"><span className="text-[#1F2937] mt-1">▶</span> <span><strong>Security Rules:</strong> Aislamiento de datos de usuario.</span></li>
          </ul>
        </section>

      </div>
    </div>
  );
}
