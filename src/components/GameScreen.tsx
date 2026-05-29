import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Star, Trophy, Volume2, ArrowRight, RotateCcw } from 'lucide-react';
import { level1Questions } from '../data/questions';
import { audio } from '../utils/audio';

type GameState = 'intro' | 'playing' | 'feedback_correct' | 'feedback_incorrect' | 'gameover' | 'victory';

export function GameScreen() {
  const [gameState, setGameState] = useState<GameState>('intro');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [xp, setXp] = useState(0);
  const [hp, setHp] = useState(3);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const question = level1Questions[currentQuestionIndex];
  
  const startGame = () => {
    audio.playClick();
    setGameState('playing');
    setCurrentQuestionIndex(0);
    setHp(3);
    setXp(0);
  };

  const speakFeedback = (isCorrect: boolean, optIndex: number) => {
    if (isCorrect) {
      audio.speak(`Excellent ! ${question.explanation} ${question.encouragement}`);
    } else {
      const correctAnsText = question.options[question.correctAnswer];
      audio.speak(`Attention. La bonne réponse est : ${question.textParts[0]} ${correctAnsText} ${question.textParts[1]}. ${question.explanation}`);
    }
  };

  const handleSelect = (index: number) => {
    if (gameState !== 'playing') return;
    setSelectedOption(index);
    
    const isCorrect = index === question.correctAnswer;
    
    if (isCorrect) {
      audio.playCorrect();
      setGameState('feedback_correct');
      setXp(prev => prev + 50);
      speakFeedback(true, index);
    } else {
      audio.playIncorrect();
      setGameState('feedback_incorrect');
      setHp(prev => prev - 1);
      speakFeedback(false, index);
    }
  };

  const handleReplayAudio = () => {
    audio.playClick();
    speakFeedback(gameState === 'feedback_correct', selectedOption!);
  };

  const nextQuestion = () => {
    audio.playClick();
    setSelectedOption(null);
    if (hp <= 0) {
      setGameState('gameover');
      return;
    }
    
    if (currentQuestionIndex + 1 >= level1Questions.length) {
      audio.playVictory();
      setGameState('victory');
    } else {
      setCurrentQuestionIndex(prev => prev + 1);
      setGameState('playing');
    }
  };

  const retryQuestion = () => {
    audio.playClick();
    setSelectedOption(null);
    if (hp <= 0) {
      setGameState('gameover');
      return;
    }
    setGameState('playing');
  };

  return (
    <div className="w-full h-[calc(100vh-100px)] flex items-center justify-center p-4">
      {/* Mobile Device Frame -> Bright Light Theme Container */}
      <div className="w-full max-w-2xl h-full max-h-[850px] md:h-[700px] border-4 border-[#1F2937] bg-white rounded-3xl shadow-[8px_8px_0px_0px_#1F2937] relative overflow-hidden flex flex-col items-center">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(#1F2937 2px, transparent 2px)', backgroundSize: '16px 16px' }}></div>
        
        {/* Game UI Header */}
        <div className="w-full bg-[#F8FAFC] p-4 flex justify-between items-center text-[#1F2937] border-b-4 border-[#1F2937] z-10">
          <div className="flex gap-2">
            {[...Array(3)].map((_, i) => (
              <Heart key={i} className={`w-8 h-8 transition-colors ${i < hp ? 'text-[#FF6B6B] fill-[#FF6B6B]' : 'text-gray-300 fill-gray-200'}`} />
            ))}
          </div>
          <div className="bg-[#FFE66D] border-4 border-[#1F2937] px-4 py-2 flex items-center gap-3 shadow-[4px_4px_0px_0px_#1F2937] rounded-full">
            <Star className="w-5 h-5 text-[#1F2937] fill-[#1F2937]" />
            <span className="font-black text-lg text-[#1F2937]">{xp} XP</span>
          </div>
        </div>

        <div className="flex-1 w-full flex flex-col p-6 relative z-10">
          
          <AnimatePresence mode="wait">
            {gameState === 'intro' && (
              <motion.div 
                key="intro"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="flex-1 flex flex-col items-center justify-center text-center gap-6"
              >
                <div className="w-32 h-32 bg-[#4ECDC4] border-4 border-[#1F2937] rounded-2xl flex flex-col items-center justify-center shadow-[6px_6px_0px_0px_#1F2937] animate-bounce">
                  <span className="text-6xl text-white">✈️</span>
                </div>
                
                <div>
                  <h1 className="font-black text-4xl text-[#1F2937] mb-2 leading-tight uppercase italic tracking-tighter">CHRONO<br/>VOYAGE</h1>
                  <p className="font-bold text-[#1F2937] bg-[#FFE66D] inline-block px-4 py-1 rounded-full border-2 border-[#1F2937]">NIVEL A1</p>
                </div>

                <div className="bg-white p-4 flex flex-col gap-1 border-4 border-[#1F2937] rounded-xl shadow-[4px_4px_0px_0px_#1F2937] max-w-sm w-full mx-auto">
                   <span className="text-xs text-[#4ECDC4] font-black tracking-widest uppercase">Misión Actual</span>
                   <span className="text-lg font-black text-[#1F2937] uppercase">Le Passé Composé</span>
                </div>

                <button 
                  onClick={startGame}
                  className="font-black text-xl mt-4 bg-[#6EEB83] text-[#1F2937] px-10 py-4 border-4 border-[#1F2937] rounded-full shadow-[6px_6px_0px_0px_#1F2937] hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_#1F2937] transition-all"
                >
                  JOUER !
                </button>
              </motion.div>
            )}

            {(gameState === 'playing' || gameState.startsWith('feedback')) && (
              <motion.div 
                key="playing"
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -50, opacity: 0 }}
                className="flex-1 flex flex-col w-full h-full pb-8 md:pb-0"
              >
                {/* Question Bubble Layout */}
                <div className="bg-white border-4 border-[#1F2937] rounded-2xl p-6 shadow-[6px_6px_0px_0px_#1F2937] relative mb-8 mt-4">
                  <div className="absolute -top-6 left-6 bg-[#4ECDC4] border-4 border-[#1F2937] text-white px-4 py-1 rounded-full font-black text-xs shadow-[2px_2px_0px_0px_#1F2937]">
                    VERBE : {question.infinitive.toUpperCase()}
                  </div>
                  
                  <div className="flex flex-wrap gap-x-3 gap-y-4 items-center justify-center text-center mt-4 text-xl md:text-2xl font-black">
                    <span className="text-[#1F2937]">{question.textParts[0]}</span>
                    <span className={`inline-block min-w-[120px] border-b-4 px-2 py-1 transition-colors ${
                       gameState === 'feedback_correct' ? 'border-[#6EEB83] text-[#6EEB83]' :
                       gameState === 'feedback_incorrect' ? 'border-[#FF6B6B] text-[#FF6B6B]' :
                       'border-dashed border-[#1F2937] text-[#1F2937]/20'
                    }`}>
                      {gameState.startsWith('feedback') && selectedOption !== null 
                        ? question.options[selectedOption] 
                        : " "}
                    </span>
                    <span className="text-[#1F2937]">{question.textParts[1]}</span>
                  </div>
                </div>

                {/* Options Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-auto">
                  {question.options.map((opt, i) => {
                    let btnClass = "bg-[#F8FAFC] border-4 border-[#1F2937] text-[#1F2937] hover:bg-[#FFE66D] shadow-[4px_4px_0px_0px_#1F2937]";
                    
                    if (gameState.startsWith('feedback')) {
                      if (i === question.correctAnswer) {
                        btnClass = "bg-[#6EEB83] text-[#1F2937] border-4 border-[#1F2937] shadow-[4px_4px_0px_0px_#1F2937]";
                      } else if (i === selectedOption) {
                        btnClass = "bg-[#FF6B6B] text-white border-4 border-[#1F2937] shadow-[4px_4px_0px_0px_#1F2937]";
                      } else {
                        btnClass = "bg-gray-100 text-gray-400 border-4 border-gray-300 shadow-none opacity-50";
                      }
                    }

                    return (
                      <button
                        key={i}
                        disabled={gameState !== 'playing'}
                        onClick={() => handleSelect(i)}
                        className={`p-4 font-black transition-all rounded-xl text-sm md:text-lg ${btnClass} flex items-center gap-4 ${gameState === 'playing' ? 'hover:-translate-y-1' : ''}`}
                      >
                        <div className={`w-8 h-8 flex items-center justify-center border-2 rounded-full shrink-0 ${gameState.startsWith('feedback') && (i === question.correctAnswer || i === selectedOption) ? 'border-current bg-white/30' : 'border-[#1F2937] bg-white'}`}>
                          {['A','B','C','D'][i]}
                        </div>
                        <span className="text-left leading-tight">{opt}</span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {gameState === 'gameover' && (
              <motion.div 
                key="gameover"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex-1 flex flex-col items-center justify-center text-center gap-6"
              >
                <div className="w-32 h-32 bg-white flex items-center justify-center border-4 border-[#FF6B6B] rounded-full shadow-[6px_6px_0px_0px_#FF6B6B] mb-4">
                   <span className="text-6xl">💔</span>
                </div>
                <div>
                  <h1 className="font-black text-4xl text-[#FF6B6B] uppercase mb-2">Game Over</h1>
                  <p className="font-bold text-[#1F2937]/70 text-lg">Plus de vies !</p>
                </div>
                <button 
                  onClick={startGame}
                  className="font-black text-xl mt-6 bg-[#1F2937] text-white px-8 py-4 rounded-full border-4 border-[#1F2937] shadow-[6px_6px_0px_0px_#4ECDC4] hover:-translate-y-1 transition-transform"
                >
                  RÉESSAYER
                </button>
              </motion.div>
            )}

            {gameState === 'victory' && (
              <motion.div 
                key="victory"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex-1 flex flex-col items-center justify-center text-center gap-6"
              >
                <div className="w-40 h-40 bg-[#FFE66D] flex items-center justify-center border-4 border-[#1F2937] rounded-full shadow-[8px_8px_0px_0px_#1F2937] mb-4 animate-bounce">
                  <Trophy className="w-20 h-20 text-[#1F2937]" />
                </div>
                <div>
                  <h1 className="font-black text-4xl text-[#1F2937] uppercase mb-2">Félicitations !</h1>
                  <p className="font-bold text-[#1F2937] text-xl uppercase bg-[#6EEB83] px-4 py-2 border-4 border-[#1F2937] rounded-xl inline-block -rotate-2">Niveau complété</p>
                </div>
                
                <div className="bg-white border-4 border-[#1F2937] p-4 rounded-xl shadow-[4px_4px_0px_0px_#1F2937] mt-4 flex items-center gap-4">
                  <Star className="w-8 h-8 text-[#FFE66D] fill-[#FFE66D]" />
                  <div className="text-left">
                    <p className="font-black text-sm text-[#1F2937]/50 uppercase">Score total</p>
                    <p className="font-black text-2xl text-[#1F2937]">{xp} XP</p>
                  </div>
                </div>

                <button 
                  onClick={startGame}
                  className="font-black text-xl mt-6 bg-[#4ECDC4] text-[#1F2937] px-8 py-4 rounded-full border-4 border-[#1F2937] shadow-[6px_6px_0px_0px_#1F2937] hover:-translate-y-1 transition-transform flex items-center gap-2"
                >
                  SUIVANT <ArrowRight className="w-6 h-6" />
                </button>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
        
        {/* Pedagogical Feedback Overlay */}
        <AnimatePresence>
          {gameState.startsWith('feedback') && selectedOption !== null && (
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              className={`absolute bottom-0 left-0 w-full p-4 md:p-6 z-20`}
            >
              <div className={`flex flex-col h-full bg-white border-4 border-[#1F2937] rounded-2xl p-5 shadow-[0px_8px_0px_0px_#1F2937] ${gameState === 'feedback_correct' ? 'border-t-8 border-t-[#6EEB83]' : 'border-t-8 border-t-[#FF6B6B]'}`}>
                
                <div className="flex justify-between items-start mb-3">
                  <h3 className={`font-black uppercase text-2xl ${gameState === 'feedback_correct' ? 'text-[#6EEB83]' : 'text-[#FF6B6B]'}`}>
                    {gameState === 'feedback_correct' ? '⭐ SUPER !' : '❌ OUPS !'}
                  </h3>
                  <button onClick={handleReplayAudio} className="p-2 bg-[#F8FAFC] border-2 border-[#1F2937] rounded-full hover:bg-[#FFE66D] transition-colors" title="Écouter">
                    <Volume2 className="w-5 h-5 text-[#1F2937]" />
                  </button>
                </div>

                {gameState === 'feedback_incorrect' && (
                  <div className="bg-[#F8FAFC] p-3 rounded-lg border-2 border-gray-200 mb-3">
                    <p className="text-sm font-bold text-gray-500 uppercase mb-1">Réponse correcte :</p>
                    <p className="font-bold text-[#1F2937] text-lg">
                      "{question.textParts[0]} <span className="text-[#6EEB83]">{question.options[question.correctAnswer]}</span> {question.textParts[1]}"
                    </p>
                  </div>
                )}

                <div className="mb-6">
                  <p className="font-medium text-[#1F2937] text-md leading-relaxed">
                    <span className="font-bold mr-1">💡 Explication :</span> {question.explanation}
                  </p>
                  <p className="font-bold text-[#4ECDC4] mt-2 italic text-sm">
                    {question.encouragement}
                  </p>
                </div>

                <div className="mt-auto flex justify-end gap-3">
                  {gameState === 'feedback_incorrect' ? (
                    <>
                      <button 
                         onClick={retryQuestion}
                         className="flex-1 font-bold text-sm md:text-md px-4 py-3 rounded-xl border-4 border-[#1F2937] text-[#1F2937] bg-white shadow-[4px_4px_0px_0px_#1F2937] hover:-translate-y-1 transition-transform flex items-center justify-center gap-2"
                      >
                         <RotateCcw className="w-4 h-4"/> ESSAYER ENCORE
                      </button>
                      <button 
                         onClick={nextQuestion}
                         className="flex-1 font-bold text-sm md:text-md px-4 py-3 rounded-xl border-4 border-[#1F2937] text-[#1F2937] bg-[#FFE66D] shadow-[4px_4px_0px_0px_#1F2937] hover:-translate-y-1 transition-transform flex items-center justify-center gap-2"
                      >
                         SUIVANT <ArrowRight className="w-4 h-4"/>
                      </button>
                    </>
                  ) : (
                    <button 
                      onClick={nextQuestion}
                      className="w-full font-black text-xl px-6 py-3 rounded-xl border-4 border-[#1F2937] text-[#1F2937] bg-[#FFE66D] shadow-[4px_4px_0px_0px_#1F2937] hover:-translate-y-1 transition-transform flex items-center justify-center gap-2 uppercase"
                    >
                      Bouton Suivant <ArrowRight className="w-6 h-6"/>
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
