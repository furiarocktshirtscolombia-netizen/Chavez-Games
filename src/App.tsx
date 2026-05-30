import { useState } from 'react';
import { GameScreen } from './components/GameScreen';
import { LearnScreen } from './components/LearnScreen';
import { GDDScreen } from './components/GDDScreen';
import { ArchitectureScreen } from './components/ArchitectureScreen';
import { RoadmapScreen } from './components/RoadmapScreen';
import {
  FileText,
  Server,
  MapIcon,
  BookOpen,
  Volume2,
  VolumeX
} from 'lucide-react';

import { audio } from './utils/audio';
import backgroundImage from './assets/background.png';

export default function App() {
  const [activeTab, setActiveTab] = useState<
    'game' | 'learn' | 'gdd' | 'architecture' | 'roadmap'
  >('game');

  const [isMuted, setIsMuted] = useState(false);

  const tabs = [
    { id: 'game', label: 'Jouer' },
    { id: 'learn', label: 'Apprendre' },
    { id: 'gdd', label: 'GDD' },
    { id: 'architecture', label: 'Tech' },
    { id: 'roadmap', label: 'Roadmap' },
  ] as const;

  const handleMuteToggle = () => {
    audio.playClick();

    const newMutedState = !isMuted;

    setIsMuted(newMutedState);
    audio.isMuted = newMutedState;
  };

  return (
    <div
      className="min-h-screen text-[var(--color-text)] flex flex-col font-sans"
      style={{
        backgroundImage: `linear-gradient(
          rgba(0,0,0,0.45),
          rgba(0,0,0,0.45)
        ), url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* HEADER */}
      <header className="border-b-4 border-[#1F2937] bg-white/95 backdrop-blur-md px-4 md:px-8 py-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">

          {/* LOGO */}
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 border-4 border-[#1F2937] rounded-xl overflow-hidden shadow-[4px_4px_0px_0px_#1F2937]">
              <img
                src={backgroundImage}
                alt="Chrono Voyage"
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <p className="text-[10px] text-[#4ECDC4] uppercase tracking-widest font-black">
                CHRONO VOYAGE
              </p>

              <p className="text-xl font-black leading-none uppercase text-[#1F2937]">
                Le Passé Composé
              </p>
            </div>
          </div>

          {/* MENÚ */}
          <nav className="flex gap-3 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 items-center">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  audio.playClick();
                  setActiveTab(tab.id as typeof activeTab);
                }}
                className={`px-4 py-2 border-4 rounded-xl font-black uppercase text-sm shadow-[4px_4px_0px_0px_#1F2937] transition-transform hover:-translate-y-1 whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-[#FFE66D] border-[#1F2937] text-[#1F2937]'
                    : 'bg-white border-[#1F2937] text-[#1F2937]/70 hover:text-[#1F2937]'
                }`}
              >
                {tab.label}
              </button>
            ))}

            <button
              onClick={handleMuteToggle}
              className="ml-2 p-2 px-4 border-4 border-[#1F2937] rounded-xl bg-white shadow-[4px_4px_0px_0px_#1F2937] hover:-translate-y-1 transition-transform"
            >
              {isMuted ? (
                <VolumeX className="w-5 h-5 text-[#FF6B6B]" />
              ) : (
                <Volume2 className="w-5 h-5 text-[#1F2937]" />
              )}
            </button>
          </nav>
        </div>
      </header>

      {/* CONTENIDO */}
      <main className="flex-1 w-full">

        {activeTab === 'game' && (
          <div className="max-w-6xl mx-auto my-8">
            <div className="bg-white/92 backdrop-blur-md rounded-3xl shadow-2xl overflow-hidden">
              <GameScreen />
            </div>
          </div>
        )}

        {activeTab !== 'game' && (
          <div className="max-w-5xl mx-auto p-4 md:p-8 my-8">
            <div className="bg-white/92 backdrop-blur-md rounded-3xl shadow-2xl p-6 md:p-10">

              {activeTab === 'learn' && <LearnScreen />}

              {activeTab === 'gdd' && <GDDScreen />}

              {activeTab === 'architecture' && (
                <ArchitectureScreen />
              )}

              {activeTab === 'roadmap' && <RoadmapScreen />}

            </div>
          </div>
        )}

      </main>
    </div>
  );
}
