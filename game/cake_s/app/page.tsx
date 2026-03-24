'use client';

import { useEffect, useRef, useState } from 'react';
import { GameScene } from '../lib/GameScene';
import { GameState, IngredientType } from '../lib/constants';
import { motion, AnimatePresence } from 'motion/react';

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const gameSceneRef = useRef<GameScene | null>(null);
  
  const [gameState, setGameState] = useState<GameState>(GameState.IDLE);
  const [dwellProgress, setDwellProgress] = useState(0);
  const [selectedIngredient, setSelectedIngredient] = useState<IngredientType | null>(null);
  const [showChocoModal, setShowChocoModal] = useState(false);
  const [chocoText, setChocoText] = useState('오늘도 행복한 하루!');

  useEffect(() => {
    if (containerRef.current && !gameSceneRef.current) {
      gameSceneRef.current = new GameScene(
        containerRef.current,
        setGameState,
        setDwellProgress
      );
    }
    
    return () => {
      if (gameSceneRef.current) {
        gameSceneRef.current.dispose();
        gameSceneRef.current = null;
      }
    };
  }, []);

  const handleSelectIngredient = (type: IngredientType) => {
    if (gameSceneRef.current) {
      gameSceneRef.current.selectIngredient(type);
      setSelectedIngredient(type);
    }
  };

  const handleFinish = () => {
    setShowChocoModal(true);
  };

  const submitChocoPlate = () => {
    setShowChocoModal(false);
    if (gameSceneRef.current) {
      gameSceneRef.current.placeChocoPlate(chocoText);
    }
  };

  const handleNext = () => {
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ type: 'GAME_NEXT', game: 'cake_s' }, '*');
    }
    window.dispatchEvent(new CustomEvent('game-next'));
  };

  const handleReset = () => {
    if (gameSceneRef.current) {
      gameSceneRef.current.reset();
      setSelectedIngredient(null);
      setChocoText('오늘도 행복한 하루!');
    }
  };

  return (
    <main className="relative w-full h-screen overflow-hidden bg-[#ffe4e1]">
      {/* 3D Container */}
      <div ref={containerRef} className="absolute inset-0" />
      
      {/* Gaze Cursor Simulation */}
      <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center mix-blend-difference">
        <div className="relative flex items-center justify-center">
          <div className="absolute w-2 h-2 bg-white rounded-full" />
          {(gameState === GameState.INGREDIENT_SELECTED || gameState === GameState.CREAM_SELECTED) && dwellProgress > 0 && (
            <svg className="absolute w-12 h-12 -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="rgba(255,255,255,0.3)"
                strokeWidth="8"
              />
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="white"
                strokeWidth="8"
                strokeDasharray="251.2"
                strokeDashoffset={251.2 * (1 - dwellProgress)}
                className="transition-all duration-75"
              />
            </svg>
          )}
        </div>
      </div>

      {/* Top Status Bar */}
      {gameState === GameState.IDLE && (
        <div className="absolute top-0 left-0 w-full p-6 pointer-events-none z-10 flex justify-center">
          <motion.div 
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-white/80 backdrop-blur-md px-6 py-3 rounded-full shadow-lg border border-white/40"
          >
            <h1 className="text-xl font-serif text-amber-900 font-bold">
              재료를 선택하여 장식을 시작하세요
            </h1>
          </motion.div>
        </div>
      )}

      {/* Bottom Status Bar for Complete */}
      {gameState === GameState.COMPLETE && (
        <div className="absolute bottom-12 left-0 w-full pointer-events-none z-10 flex justify-center">
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-white/80 backdrop-blur-md px-8 py-6 rounded-[2rem] shadow-2xl border border-white/40 flex flex-col items-center gap-5 pointer-events-auto"
          >
            <motion.h1 
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="text-2xl font-serif text-amber-900 font-bold"
            >
              멋진 타르트 완성!
            </motion.h1>
            <button
              onClick={handleReset}
              className="px-8 py-3 bg-amber-200 hover:bg-amber-300 text-amber-900 font-bold text-base rounded-full transition-all shadow-md active:scale-95"
            >
              다시 꾸미기
            </button>
          </motion.div>
        </div>
      )}

      {/* Ingredient UI Panel */}
      {gameState !== GameState.COMPLETE && (
        <motion.div 
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20"
        >
          <div className="bg-white/90 backdrop-blur-xl p-3 rounded-3xl shadow-2xl border border-white/50 flex flex-col gap-3">
            
            {/* Fruits */}
            <div className="flex gap-2 items-center justify-center">
              <span className="text-sm font-bold text-amber-800 uppercase tracking-widest w-12 text-right">과일</span>
              <div className="h-6 w-px bg-amber-200 mx-1" />
              <IngredientBtn 
                name="딸기" 
                type={IngredientType.STRAWBERRY} 
                onClick={() => handleSelectIngredient(IngredientType.STRAWBERRY)} 
                active={selectedIngredient === IngredientType.STRAWBERRY}
              />
              <IngredientBtn 
                name="블루베리" 
                type={IngredientType.BLUEBERRY} 
                onClick={() => handleSelectIngredient(IngredientType.BLUEBERRY)} 
                active={selectedIngredient === IngredientType.BLUEBERRY}
              />
              <IngredientBtn 
                name="샤인머스캣" 
                type={IngredientType.MUSCAT} 
                onClick={() => handleSelectIngredient(IngredientType.MUSCAT)} 
                active={selectedIngredient === IngredientType.MUSCAT}
              />
            </div>

            {/* Creams */}
            <div className="flex gap-2 items-center justify-center">
              <span className="text-sm font-bold text-amber-800 uppercase tracking-widest w-12 text-right">크림</span>
              <div className="h-6 w-px bg-amber-200 mx-1" />
              <IngredientBtn 
                name="바닐라" 
                type={IngredientType.CREAM_VANILLA} 
                onClick={() => handleSelectIngredient(IngredientType.CREAM_VANILLA)} 
                active={selectedIngredient === IngredientType.CREAM_VANILLA}
              />
              <IngredientBtn 
                name="초콜릿" 
                type={IngredientType.CREAM_CHOCO} 
                onClick={() => handleSelectIngredient(IngredientType.CREAM_CHOCO)} 
                active={selectedIngredient === IngredientType.CREAM_CHOCO}
              />
              <IngredientBtn 
                name="딸기" 
                type={IngredientType.CREAM_STRAWBERRY} 
                onClick={() => handleSelectIngredient(IngredientType.CREAM_STRAWBERRY)} 
                active={selectedIngredient === IngredientType.CREAM_STRAWBERRY}
              />
              <IngredientBtn 
                name="블루베리" 
                type={IngredientType.CREAM_BLUEBERRY} 
                onClick={() => handleSelectIngredient(IngredientType.CREAM_BLUEBERRY)} 
                active={selectedIngredient === IngredientType.CREAM_BLUEBERRY}
              />
            </div>

            <div className="pt-2 border-t border-amber-100 flex justify-center">
              <button 
                onClick={handleFinish}
                className="px-6 py-2.5 bg-amber-800 hover:bg-amber-900 text-white font-bold rounded-full shadow-lg transition-all hover:scale-105 active:scale-95 text-sm"
              >
                장식 완료하기
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Chocolate Plate Modal */}
      <AnimatePresence>
        {showChocoModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white p-8 rounded-3xl shadow-2xl max-w-md w-full"
            >
              <h2 className="text-2xl font-serif font-bold text-amber-900 mb-4">초콜릿 메시지 추가</h2>
              <p className="text-amber-700 mb-6">타르트를 완성할 초콜릿 판에 메시지를 적어주세요.</p>
              
              <input 
                type="text" 
                value={chocoText}
                style={{ fontFamily: 'Griun' }}
                onChange={(e) => setChocoText(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border-2 border-amber-200 focus:border-amber-500 focus:outline-none mb-6 text-lg font-serif text-center"
                placeholder="오늘도 행복한 하루!"
                maxLength={20}
              />
              
              <div className="flex gap-4">
                <button 
                  onClick={() => setShowChocoModal(false)}
                  className="flex-1 py-3 px-4 rounded-xl font-bold text-amber-800 bg-amber-100 hover:bg-amber-200 transition-colors"
                >
                  취소
                </button>
                <button 
                  onClick={submitChocoPlate}
                  className="flex-1 py-3 px-4 rounded-xl font-bold text-white bg-amber-800 hover:bg-amber-900 transition-colors shadow-lg"
                >
                  판 올리기
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Added overlay assets only; existing UI remains untouched */}
      <div className="absolute top-10 left-20 z-0 pointer-events-none">
        <div className="relative">
          <img
            src="/assets/other_sign.png"
            alt="시간 및 타이틀 구름 표지"
            className="block w-[250px] h-auto"
            draggable={false}
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center leading-tight -translate-y-0">
            <p className="cake-sign-text text-white text-[35px]">16:00</p>
            <p className="cake-sign-text text-[#E9F2C7] text-[40px] mt-3">타르트 만들기</p>
          </div>
          <img
            src="/assets/cake_time.png"
            alt="타이머 캐릭터"
            className="absolute top-[-10px] left-[-35px] w-[78px] h-auto"
            draggable={false}
          />
        </div>
      </div>

      <button
        type="button"
        onClick={handleNext}
        aria-label="다음"
        className="absolute right-6 bottom-0 z-40 bg-transparent border-0 p-0 cursor-pointer"
      >
        <img
          src="/assets/cake_next.png"
          alt="다음 캐릭터"
          className="block w-[170px] h-auto"
          draggable={false}
        />
      </button>

      <style jsx global>{`
        @font-face {
          font-family: 'Griun';
          src: url('/assets/Griun_Myoeunddobak-Rg.ttf') format('truetype');
          font-weight: normal;
          font-style: normal;
        }

        .cake-sign-text {
          font-family: 'Griun', sans-serif;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);
          white-space: nowrap;
        }
      `}</style>
    </main>
  );
}

import { Canvas } from '@react-three/fiber';
import { Environment, Float } from '@react-three/drei';
import { useMemo } from 'react';
import { ObjectFactory } from '../lib/ObjectFactory';

function Mini3DIcon({ type }: { type: IngredientType }) {
  return (
    <div className="w-full h-full pointer-events-none">
      <Canvas camera={{ position: [0, 0, 2.5], fov: 45 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
          <IconMesh type={type} />
        </Float>
      </Canvas>
    </div>
  );
}

function IconMesh({ type }: { type: IngredientType }) {
  const object = useMemo(() => {
    switch (type) {
      case IngredientType.STRAWBERRY: return ObjectFactory.createStrawberry();
      case IngredientType.BLUEBERRY: return ObjectFactory.createBlueberry();
      case IngredientType.MUSCAT: return ObjectFactory.createMuscat();
      case IngredientType.CREAM_VANILLA: return ObjectFactory.createPipingBag(0xffffee);
      case IngredientType.CREAM_CHOCO: return ObjectFactory.createPipingBag(0x3b2015);
      case IngredientType.CREAM_STRAWBERRY: return ObjectFactory.createPipingBag(0xffb6c1);
      case IngredientType.CREAM_BLUEBERRY: return ObjectFactory.createPipingBag(0x6a5acd);
      default: return null;
    }
  }, [type]);

  if (!object) return null;
  return <primitive object={object} />;
}

function IngredientBtn({ name, type, onClick, active }: { name: string, type: IngredientType, onClick: () => void, active: boolean }) {
  return (
    <button 
      onClick={onClick}
      className={`group relative w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 bg-white/50 backdrop-blur-sm overflow-hidden ${active ? 'scale-110 shadow-xl ring-4 ring-amber-400 ring-offset-2' : 'hover:scale-105 shadow-md hover:shadow-lg border border-white/50'}`}
    >
      <Mini3DIcon type={type} />
      
      {/* Tooltip */}
      <div className="absolute -top-10 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-900 text-white text-xs px-3 py-1.5 rounded-lg whitespace-nowrap pointer-events-none z-50">
        {name}
      </div>
    </button>
  );
}
