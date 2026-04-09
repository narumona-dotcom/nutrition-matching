/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, ReactNode } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  RotateCcw,
  Trophy,
  Timer,
  Play,
  BookOpen,
  BrainCircuit,
  Activity,
  ChevronLeft,
  Award,
  CheckCircle2,
  Heart,
  Sparkles
} from "lucide-react";

type View = "home" | "game";

interface Card {
  id: number;
  content: string;
  pairId: number;
  isFlipped: boolean;
  isMatched: boolean;
  color: string;
  glow: string;
}

const VOCAB_DATA = [
  { en: "Protein", th: "โปรตีน", level: 1 },
  { en: "Carbohydrate", th: "คาร์โบไฮเดรต", level: 1 },
  { en: "Fat", th: "ไขมัน", level: 1 },
  { en: "Vitamin", th: "วิตามิน", level: 1 },
  { en: "Mineral", th: "แร่ธาตุ", level: 1 },
  { en: "Fiber", th: "ใยอาหาร", level: 1 },
  { en: "Calcium", th: "แคลเซียม", level: 2 },
  { en: "Iron", th: "ธาตุเหล็ก", level: 2 },
  { en: "Sodium", th: "โซเดียม", level: 2 },
  { en: "Iodine", th: "ไอโอดีน", level: 2 },
  { en: "Exclusive Breastfeeding", th: "นมแม่อย่างเดียว", level: 3 },
  { en: "Complementary Food", th: "อาหารตามวัย", level: 3 },
  { en: "Malnutrition", th: "ทุพโภชนาการ", level: 3 },
  { en: "Food Pyramid", th: "ธงโภชนาการ", level: 3 },
  { en: "Energy Balance", th: "สมดุลพลังงาน", level: 3 },
];

const LEVELS = [
  {
    id: 1,
    title: "ระดับเริ่มต้น",
    desc: "สารอาหารพื้นฐาน",
    icon: <Activity className="text-blue-400" />,
    color: "from-blue-100 to-blue-50",
    text: "text-blue-600",
    cards: 6
  },
  {
    id: 2,
    title: "ระดับกลาง",
    desc: "วิตามินและแร่ธาตุ",
    icon: <BrainCircuit className="text-purple-400" />,
    color: "from-purple-100 to-purple-50",
    text: "text-purple-600",
    cards: 8
  },
  {
    id: 3,
    title: "ระดับเซียน",
    desc: "โภชนาการครอบครัว",
    icon: <Trophy className="text-orange-400" />,
    color: "from-pink-100 to-pink-50",
    text: "text-pink-600",
    cards: 12
  }
];

const generateCards = (level: number) => {
  const filteredVocab = VOCAB_DATA.filter(v => v.level <= level).slice(0, level === 1 ? 6 : level === 2 ? 8 : 12);
  const colors = [
    { text: 'text-blue-400', glow: 'glow-blue' },
    { text: 'text-purple-400', glow: 'glow-purple' },
    { text: 'text-pink-400', glow: 'glow-pink' },
    { text: 'text-orange-400', glow: 'glow-orange' },
    { text: 'text-green-400', glow: 'glow-green' }
  ];
  
  let gameCards: Card[] = [];
  filteredVocab.forEach((item, index) => {
    const colorSet = colors[index % colors.length];
    // English card
    gameCards.push({ 
      id: index * 2, 
      content: item.en, 
      pairId: index, 
      isFlipped: false, 
      isMatched: false, 
      color: colorSet.text,
      glow: colorSet.glow
    });
    // Thai card
    gameCards.push({ 
      id: index * 2 + 1, 
      content: item.th, 
      pairId: index, 
      isFlipped: false, 
      isMatched: false, 
      color: colorSet.text,
      glow: colorSet.glow
    });
  });

  return gameCards.sort(() => Math.random() - 0.5);
};

export default function App() {
  const [view, setView] = useState<View>("home");
  const [name, setName] = useState("");
  const [selectedLevelId, setSelectedLevelId] = useState<number | null>(null);
  
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [matches, setMatches] = useState(0);
  const [time, setTime] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isActive, setIsActive] = useState(false);

  const currentLevel = LEVELS.find(l => l.id === selectedLevelId);

  // Timer logic
  useEffect(() => {
    let interval: any = null;
    if (isActive && !isGameOver) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, isGameOver]);

  const startGame = () => {
    if (!name || !selectedLevelId) return;
    setCards(generateCards(selectedLevelId));
    setFlippedCards([]);
    setMoves(0);
    setMatches(0);
    setTime(0);
    setIsGameOver(false);
    setIsActive(false);
    setView("game");
  };

  const handleCardClick = (id: number) => {
    if (!isActive) setIsActive(true);
    
    const cardIndex = cards.findIndex(c => c.id === id);
    if (flippedCards.length === 2 || cards[cardIndex].isFlipped || cards[cardIndex].isMatched) return;

    const newCards = [...cards];
    newCards[cardIndex].isFlipped = true;
    setCards(newCards);

    const newFlipped = [...flippedCards, id];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(m => m + 1);
      const [firstId, secondId] = newFlipped;
      const firstCard = cards.find(c => c.id === firstId)!;
      const secondCard = cards.find(c => c.id === secondId)!;
      
      if (firstCard.pairId === secondCard.pairId) {
        // Match found
        setTimeout(() => {
          setCards(prev => prev.map(c => c.pairId === firstCard.pairId ? { ...c, isMatched: true } : c));
          setFlippedCards([]);
          setMatches(m => {
            const newMatches = m + 1;
            const totalPairs = VOCAB_DATA.filter(v => v.level <= (selectedLevelId || 1)).slice(0, selectedLevelId === 1 ? 6 : selectedLevelId === 2 ? 8 : 12).length;
            if (newMatches === totalPairs) {
              setIsGameOver(true);
            }
            return newMatches;
          });
        }, 500);
      } else {
        // No match
        setTimeout(() => {
          setCards(prev => prev.map(c => c.id === firstId || c.id === secondId ? { ...c, isFlipped: false } : c));
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  const resetGame = () => {
    if (selectedLevelId) {
      setCards(generateCards(selectedLevelId));
      setFlippedCards([]);
      setMoves(0);
      setMatches(0);
      setTime(0);
      setIsGameOver(false);
      setIsActive(false);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="min-h-screen relative flex flex-col items-center justify-center p-4 md:p-8">
      {/* Background Orbs */}
      <div className="bg-orb orb-1" />
      <div className="bg-orb orb-2" />
      <div className="bg-orb orb-3" />
      <div className="bg-orb orb-4" />

      <AnimatePresence mode="wait">
        {view === "home" ? (
          <motion.div 
            key="home"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="flex flex-col items-center justify-center w-full max-w-2xl z-10"
          >
            {/* Header Section */}
            <div className="text-center mb-12 space-y-2">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-white/50 rounded-full shadow-inner">
                  <Heart className="text-pink-400 fill-pink-400" size={28} />
                </div>
              </div>
              <h1 className="text-5xl md:text-6xl main-title text-slate-700 opacity-90">
                Matching Pairs
              </h1>
              <p className="text-slate-400 font-light tracking-[0.2em] text-xs uppercase">
                Family Nutrition Learning Game
              </p>
            </div>

            {/* Main Glass Card */}
            <div className="glass-card w-full max-w-lg p-10 space-y-10 border-white/80">
              <div className="space-y-3">
                <label className="text-xs font-light text-slate-400 ml-2 uppercase tracking-widest">ชื่อผู้เรียน</label>
                <input 
                  type="text" 
                  placeholder="ใส่ชื่อที่นี่..."
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-white/40 border border-white/60 rounded-full px-8 py-4 outline-none focus:ring-2 focus:ring-pink-200 transition-all text-slate-600 font-light placeholder:text-slate-300 shadow-sm"
                />
              </div>

              <div className="grid grid-cols-1 gap-3">
                {LEVELS.map((level) => (
                  <button
                    key={level.id}
                    onClick={() => setSelectedLevelId(level.id)}
                    className={`p-4 rounded-3xl flex items-center justify-between transition-all border ${
                      selectedLevelId === level.id 
                      ? `bg-gradient-to-r ${level.color} border-white shadow-md scale-[1.02]` 
                      : 'bg-white/30 border-transparent hover:bg-white/50'
                    }`}
                  >
                    <div className="text-left px-4">
                      <h3 className={`text-sm font-normal ${selectedLevelId === level.id ? level.text : 'text-slate-500'}`}>{level.title}</h3>
                      <p className="text-[12px] text-slate-400 font-light">{level.desc}</p>
                    </div>
                    {selectedLevelId === level.id && <Sparkles size={16} className={level.text} />}
                  </button>
                ))}
              </div>

              <button 
                disabled={!name || !selectedLevelId}
                onClick={startGame}
                className={`w-full py-5 rounded-full font-light text-lg transition-all duration-500 flex items-center justify-center gap-2
                  ${name && selectedLevelId 
                    ? 'bg-slate-700 text-white shadow-xl shadow-slate-200 hover:bg-slate-800 cursor-pointer' 
                    : 'bg-slate-100 text-slate-300 cursor-not-allowed opacity-50'}
                `}
              >
                <Play size={18} fill="currentColor" />
                เริ่มต้นการเรียนรู้
              </button>
            </div>

            {/* Footer Instruction */}
            <div className="mt-8 flex items-center gap-2 text-slate-400 text-sm">
              <BookOpen size={16} />
              <span>ใช้ข้อมูลอ้างอิงจาก คู่มือความรู้ด้านโภชนาการ (กรมอนามัย)</span>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="game"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="w-full max-w-5xl z-10 flex flex-col items-center"
          >
            <header className="w-full flex flex-col md:flex-row justify-between items-center gap-6 mb-10">
              <div className="flex items-center gap-5">
                <button 
                  onClick={() => setView("home")}
                  className="glass-card p-3 rounded-full hover:bg-white/40 transition-all active:scale-90 border-white/60"
                >
                  <ChevronLeft className="w-6 h-6 text-slate-500" />
                </button>
                <div className="flex flex-col">
                  <h1 className="text-3xl md:text-4xl main-title bg-clip-text text-transparent bg-gradient-to-r from-blue-500 via-purple-600 to-pink-600">
                    {currentLevel?.title}
                  </h1>
                  <p className="text-slate-400 font-light flex items-center gap-2 text-sm">
                    <Heart className="w-3 h-3 text-pink-400 fill-pink-400" /> Student: {name}
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="glass-card px-6 py-3 rounded-full flex items-center gap-3 border-white/60 shadow-sm">
                  <Timer className="w-4 h-4 text-blue-400" />
                  <span className="text-lg font-mono font-medium text-slate-600">{formatTime(time)}</span>
                </div>
                <div className="glass-card px-6 py-3 rounded-full flex items-center gap-3 border-white/60 shadow-sm">
                  <RotateCcw className="w-4 h-4 text-purple-400" />
                  <span className="text-lg font-mono font-medium text-slate-600">{moves} <span className="text-xs text-slate-400 uppercase font-light">Moves</span></span>
                </div>
              </div>
            </header>

            <main className={`grid gap-4 md:gap-6 w-full ${
              selectedLevelId === 3 
                ? 'grid-cols-4 md:grid-cols-6' 
                : selectedLevelId === 2 
                  ? 'grid-cols-4' 
                  : 'grid-cols-3 md:grid-cols-4'
            }`}>
              {cards.map((card) => (
                <div 
                  key={card.id}
                  className="aspect-[3/4] perspective-1000 cursor-pointer group"
                  onClick={() => handleCardClick(card.id)}
                >
                  <motion.div 
                    className={`relative w-full h-full transition-transform duration-500 preserve-3d ${card.isFlipped || card.isMatched ? 'rotate-y-180' : ''}`}
                    animate={{ rotateY: card.isFlipped || card.isMatched ? 180 : 0 }}
                  >
                    {/* Front (Hidden) */}
                    <div className="absolute inset-0 backface-hidden glass-card flex items-center justify-center bg-white/40 border-white/80 group-hover:bg-white/60 transition-colors">
                      <Heart className="w-8 h-8 text-pink-200/50 fill-pink-100/30" />
                    </div>

                    {/* Back (Revealed) */}
                    <div className={`absolute inset-0 backface-hidden rotate-y-180 glass-card flex flex-col items-center justify-center p-3 text-center border-2 transition-all ${card.isMatched ? 'border-green-300/50 bg-green-50/20' : 'border-white/90 bg-white/70'} ${card.isMatched ? '' : card.glow}`}>
                      <span className={`text-sm md:text-base font-medium leading-tight ${card.isMatched ? 'text-green-600' : 'text-slate-700'}`}>
                        {card.content}
                      </span>
                      {card.isMatched && (
                        <motion.div 
                          initial={{ scale: 0 }} 
                          animate={{ scale: 1 }} 
                          className="absolute top-2 right-2"
                        >
                          <CheckCircle2 className="text-green-500" size={16} />
                        </motion.div>
                      )}
                    </div>
                  </motion.div>
                </div>
              ))}
            </main>

            <footer className="mt-12">
              <button 
                onClick={resetGame}
                className="glass-card px-8 py-4 flex items-center gap-3 hover:bg-white/10 active:scale-95 transition-all glow-green group"
              >
                <RotateCcw className="w-5 h-5 text-green-400 group-hover:rotate-[-45deg] transition-transform" />
                <span className="font-bold uppercase tracking-widest text-green-400">Reset Game</span>
              </button>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Game Over Modal */}
      <AnimatePresence>
        {isGameOver && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-white/40 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="glass-card p-10 max-w-md w-full text-center border-white/80 flex flex-col items-center gap-8 shadow-2xl"
            >
              <div className="space-y-2">
                <div className="w-24 h-24 bg-white/50 rounded-full flex items-center justify-center mx-auto shadow-inner mb-4">
                  <Award size={48} className="text-orange-400 fill-orange-100/50" />
                </div>
                <h2 className="text-4xl main-title text-slate-700">สุดยอดไปเลย, {name}!</h2>
                <p className="text-slate-400 font-light">คุณเก่งมากที่เรียนรู้โภชนาการจนจบด่านนี้</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4 w-full">
                <div className="bg-white/40 border border-white/60 rounded-3xl p-5 shadow-sm">
                  <div className="text-[10px] text-slate-400 uppercase tracking-widest font-light mb-1">Time</div>
                  <div className="text-2xl font-mono font-medium text-blue-500">{formatTime(time)}</div>
                </div>
                <div className="bg-white/40 border border-white/60 rounded-3xl p-5 shadow-sm">
                  <div className="text-[10px] text-slate-400 uppercase tracking-widest font-light mb-1">Moves</div>
                  <div className="text-2xl font-mono font-medium text-purple-500">{moves}</div>
                </div>
              </div>

              <div className="flex flex-col gap-3 w-full">
                <button 
                  onClick={resetGame}
                  className="w-full bg-slate-700 text-white font-light py-5 rounded-full hover:bg-slate-800 transition-all active:scale-95 shadow-xl shadow-slate-200"
                >
                  เล่นอีกรอบ
                </button>
                <button 
                  onClick={() => setView("home")}
                  className="w-full bg-white/50 text-slate-500 font-light py-5 rounded-full hover:bg-white/80 transition-all active:scale-95 border border-white/60"
                >
                  กลับหน้าหลัก
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
