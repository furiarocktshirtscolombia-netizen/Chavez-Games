import React from 'react';
import { BookOpen, Volume2, Info } from 'lucide-react';
import { audio } from '../utils/audio';

export function LearnScreen() {
  const playAudio = (text: string) => {
    audio.speak(text);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12 text-[#1F2937]">
      <div className="bg-[#4ECDC4] border-4 border-[#1F2937] p-6 shadow-[8px_8px_0px_0px_#1F2937] rounded-xl flex items-center gap-4">
        <div className="w-16 h-16 bg-[#FFFFFF] rounded-full flex items-center justify-center border-4 border-[#1F2937]">
          <BookOpen className="w-8 h-8 text-[#1F2937]" />
        </div>
        <div>
          <h2 className="text-3xl font-black italic tracking-tighter uppercase text-[#1F2937]">Apprendre</h2>
          <p className="font-bold text-[#FFFFFF] uppercase">Leçon : Le Passé Composé</p>
        </div>
      </div>

      <section className="bg-white border-4 border-[#1F2937] p-6 shadow-[8px_8px_0px_0px_#1F2937] rounded-xl">
        <h3 className="text-xl font-black text-[#1F2937] border-b-4 border-[#4ECDC4] pb-2 mb-4 uppercase italic">1. Qu'est-ce que le passé composé ?</h3>
        <p className="font-bold leading-relaxed mb-4 text-[#1F2937]/80">
          Il est utilisé pour exprimer une action ponctuelle qui s'est terminée dans le passé.
        </p>
        <div className="bg-[#F8FAFC] border-2 border-[#4ECDC4] p-4 rounded-lg flex items-start gap-4">
           <Info className="w-6 h-6 text-[#4ECDC4] shrink-0" />
           <p className="font-medium text-sm">Ejemplo: Ayer <em>comí</em> una manzana = Hier, j'<em>ai mangé</em> une pomme.</p>
        </div>
      </section>

      <section className="bg-white border-4 border-[#1F2937] p-6 shadow-[8px_8px_0px_0px_#1F2937] rounded-xl">
        <h3 className="text-xl font-black text-[#1F2937] border-b-4 border-[#FFE66D] pb-2 mb-4 uppercase italic">2. Comment le former ?</h3>
        <p className="font-bold mb-4 text-center text-lg hidden md:block">
          <span className="text-[#4ECDC4]">Sujet</span> + <span className="text-[#FF6B6B]">Auxiliaire (Avoir/Être)</span> + <span className="text-[#FFE66D] drop-shadow-md">Participe Passé</span>
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-[#F8FAFC] border-2 border-[#1F2937] p-4 rounded-lg">
            <h4 className="font-black text-[#FF6B6B] mb-2 uppercase">L'auxiliaire Avoir</h4>
            <p className="text-sm font-medium mb-3">La mayoría de los verbos usan AVOIR.</p>
            <ul className="space-y-3">
              <li className="flex justify-between items-center bg-white p-3 border-2 border-[#1F2937] rounded-xl shadow-[2px_2px_0px_0px_#1F2937]">
                <span className="font-bold text-sm">J'ai mangé</span>
                <button onClick={() => playAudio("J'ai mangé")} className="p-2 hover:bg-[#FFE66D] rounded-lg transition-colors border-2 border-[#1F2937]"><Volume2 className="w-4 h-4" /></button>
              </li>
              <li className="flex justify-between items-center bg-white p-3 border-2 border-[#1F2937] rounded-xl shadow-[2px_2px_0px_0px_#1F2937]">
                <span className="font-bold text-sm">Tu as fini</span>
                <button onClick={() => playAudio("Tu as fini")} className="p-2 hover:bg-[#FFE66D] rounded-lg transition-colors border-2 border-[#1F2937]"><Volume2 className="w-4 h-4" /></button>
              </li>
            </ul>
          </div>

          <div className="bg-[#F8FAFC] border-2 border-[#1F2937] p-4 rounded-lg">
            <h4 className="font-black text-[#6EEB83] mb-2 uppercase">L'auxiliaire Être</h4>
            <p className="text-sm font-medium mb-3">Verbos de movimiento (Aller, Venir, etc.). Se acuerda en género/número.</p>
            <ul className="space-y-3">
              <li className="flex justify-between items-center bg-white p-3 border-2 border-[#1F2937] rounded-xl shadow-[2px_2px_0px_0px_#1F2937]">
                <span className="font-bold text-sm">Je suis allé(e)</span>
                <button onClick={() => playAudio("Je suis allé")} className="p-2 hover:bg-[#FFE66D] rounded-lg transition-colors border-2 border-[#1F2937]"><Volume2 className="w-4 h-4" /></button>
              </li>
              <li className="flex justify-between items-center bg-white p-3 border-2 border-[#1F2937] rounded-xl shadow-[2px_2px_0px_0px_#1F2937]">
                <span className="font-bold text-sm">Il est parti</span>
                <button onClick={() => playAudio("Il est parti")} className="p-2 hover:bg-[#FFE66D] rounded-lg transition-colors border-2 border-[#1F2937]"><Volume2 className="w-4 h-4" /></button>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-[#FFE66D] border-4 border-[#1F2937] p-6 shadow-[8px_8px_0px_0px_#1F2937] rounded-xl text-center">
        <h3 className="text-xl font-black text-[#1F2937] mb-2">Prêt à pratiquer ?</h3>
        <p className="font-bold text-[#1F2937]/80 mb-4">¡Ve a la sección "Jouer" para poner a prueba tus conocimientos!</p>
        <div className="inline-block bg-[#FFFFFF] border-2 border-[#1F2937] px-6 py-3 rounded-full font-bold shadow-[2px_2px_0px_0px_#1F2937] uppercase">
          Bonne chance ! 🚀
        </div>
      </section>
    </div>
  );
}
