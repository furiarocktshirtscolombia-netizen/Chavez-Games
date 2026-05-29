import { useState } from 'react';
import { GameScreen } from './components/GameScreen';
import { LearnScreen } from './components/LearnScreen';
import { GDDScreen } from './components/GDDScreen';
import { ArchitectureScreen } from './components/ArchitectureScreen';
import { RoadmapScreen } from './components/RoadmapScreen';
import { Gamepad2, FileText, Server, MapIcon, BookOpen, Volume2, VolumeX } from 'lucide-react';
import { audio } from './utils/audio';

export default function App() {
  const [activeTab, setActiveTab] = useState<'game' | 'learn' | 'gdd' | 'architecture' | 'roadmap'>('game');
  const [isMuted, setIsMuted] = useState(false);

  const tabs = [
    { id: 'game', label: 'Jouer', icon: Gamepad2 },
    { id: 'learn', label: 'Apprendre', icon: BookOpen },
    { id: 'gdd', label: 'GDD', icon: FileText },
    { id: 'architecture', label: 'Tech', icon: Server },
    { id: 'roadmap', label: 'Roadmap', icon: MapIcon },
  ] as const;

  const handleMuteToggle = () => {
    audio.playClick();
    const newMutedState = !isMuted;
    setIsMuted(newMutedState);
    audio.isMuted = newMutedState;
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] flex flex-col font-sans selection:bg-[var(--color-secondary)] selection:text-[var(--color-text)]">
      {/* Header Navigation */}
      <header className="border-b-4 border-[#1F2937] bg-white px-4 md:px-8 py-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#4ECDC4] border-4 border-[#1F2937] shadow-[4px_4px_0px_0px_#1F2937] rounded-xl flex items-center justify-center overflow-hidden">
               <Gamepad2 className="w-6 h-6 text-[#1F2937]" />
            </div>
            <div>
              <p className="text-[10px] text-[#4ECDC4] uppercase tracking-widest font-black">CHRONO VOYAGE</p>
              <p className="text-xl font-black leading-none uppercase text-[#1F2937]">Le Passé Composé</p>
            </div>
          </div>
          
          <nav className="flex gap-4 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 items-center">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  audio.playClick();
                  setActiveTab(tab.id as typeof activeTab);
                }}
                className={`flex items-center gap-2 px-4 py-2 border-4 shadow-[4px_4px_0px_0px_#1F2937] font-black uppercase text-sm transition-transform hover:-translate-y-1 rounded-xl whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-[#FFE66D] border-[#1F2937] text-[#1F2937]'
                    : 'bg-white border-[#1F2937] text-[#1F2937]/70 hover:text-[#1F2937]'
                }`}
              >
                <tab.icon className={`w-4 h-4 ${activeTab === tab.id ? 'text-[#1F2937]' : ''}`} />
                {tab.label}
              </button>
            ))}
            
            <button
               onClick={handleMuteToggle}
               className="ml-2 p-2 px-4 border-4 border-[#1F2937] rounded-xl bg-white shadow-[4px_4px_0px_0px_#1F2937] hover:-translate-y-1 transition-transform"
               title="Activar/Desactivar Sonido"
            >
               {isMuted ? <VolumeX className="w-5 h-5 text-[#FF6B6B]" /> : <Volume2 className="w-5 h-5 text-[#1F2937]" />}
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-full relative">
        {activeTab === 'game' && <GameScreen />}
        <div className="max-w-4xl mx-auto p-4 md:p-8">
          {activeTab === 'learn' && <LearnScreen />}
          {activeTab === 'gdd' && <GDDScreen />}
          {activeTab === 'architecture' && <ArchitectureScreen />}
          {activeTab === 'roadmap' && <RoadmapScreen />}
        </div>
      </main>
    </div>
  );
}
