'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { useGame, ToolType } from './GameProvider';
import { useDwellContext } from './DwellProvider';
import '../assets/font.css'; // 폰트 설정용 CSS 파일

const PLATE_OPTIONS = [
  { label: '생일 축하해!', imageUrl: '/assets/HBD_kor_deco.png' },
  { label: '오늘도 행복한 하루!', imageUrl: '/assets/THD_deco.png' },
  { label: 'Happy Birthday!', imageUrl: '/assets/HBD_deco.png' },
] as const;

export const UI = () => {
  const {
    selectedTool,
    setSelectedTool,
    setPlateText,
    plateText,
    addDecoration,
    setGameState,
    gameState,
    resetGame,
  } = useGame();

  const { startDwell, cancelDwell } = useDwellContext();
  const [isTyping, setIsTyping] = useState(false);
  const [selectedPlate, setSelectedPlate] = useState<string | null>(null);

  const tools: { id: ToolType; label: string; type: 'fruit' | 'cream' | 'plate' }[] = [
    { id: 'strawberry', label: '딸기', type: 'fruit' },
    { id: 'blueberry', label: '블루베리', type: 'fruit' },
    { id: 'grape', label: '샤인머스캣', type: 'fruit' },
    { id: 'cream-choco', label: '초코 크림', type: 'cream' },
    { id: 'cream-blue', label: '블루 크림', type: 'cream' },
    { id: 'cream-vanilla', label: '바닐라 크림', type: 'cream' },
    { id: 'cream-straw', label: '딸기 크림', type: 'cream' },
    { id: 'plate', label: '초콜릿 판', type: 'plate' },
  ];

  const fruits = tools.filter((t) => t.type === 'fruit');
  const creams = tools.filter((t) => t.type === 'cream');
  const plate = tools.find((t) => t.type === 'plate');

  const handleHover = (toolId: ToolType) => {
    startDwell(() => {
      if (toolId === 'plate') {
        setIsTyping(true);
      } else {
        setSelectedTool(toolId);

        if (toolId?.startsWith('cream')) {
          setGameState('CREAM_SELECTED');
        } else {
          setGameState('INGREDIENT_SELECTED');
        }
      }
    });
  };

  const handlePlaceplate = () => {
    if (!selectedPlate) return;
    setIsTyping(false);
    addDecoration({
      type: 'plate',
      position: [0, 0.6, 0],
      rotation: [0, 0, 0],
      scale: 1,
      layer: 'top',
      imageUrl: selectedPlate,
    });
    setSelectedTool(null);
    setGameState('COMPLETE');
    setSelectedPlate(null);
  };

  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-8 z-10">
      <div className="flex justify-between items-start gap-6">
        <div className="bg-white/75 backdrop-blur-xl p-8 rounded-[2rem] shadow-2xl pointer-events-auto flex gap-10 border border-white/60">
          <div className="flex flex-col gap-5">
            <span className="text-[15px] font-bold text-gray-500 uppercase tracking-[0.25em] px-2">
              과일
            </span>
            <div className="flex gap-5">
              {fruits.map((t) => (
                <ToolButton
                  key={t.id}
                  tool={t}
                  isSelected={selectedTool === t.id}
                  onHover={() => handleHover(t.id)}
                  onLeave={cancelDwell}
                />
              ))}
            </div>
          </div>

          <div className="w-px bg-gray-300/50 my-2" />

          <div className="flex flex-col gap-5">
            <span className="text-[15px] font-bold text-gray-500 uppercase tracking-[0.25em] px-2">
              크림
            </span>
            <div className="flex gap-5">
              {creams.map((t) => (
                <ToolButton
                  key={t.id}
                  tool={t}
                  isSelected={selectedTool === t.id}
                  onHover={() => handleHover(t.id)}
                  onLeave={cancelDwell}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white/75 backdrop-blur-xl p-8 rounded-[2rem] shadow-2xl pointer-events-auto border border-white/60">
          <div className="flex flex-col gap-5">
            <span className="text-[15px] font-bold text-gray-500 uppercase tracking-[0.25em] px-2">
              완성
            </span>
            {plate && (
              <ToolButton
                tool={plate}
                isSelected={selectedTool === plate.id}
                onHover={() => handleHover(plate.id)}
                onLeave={cancelDwell}
              />
            )}
          </div>
        </div>
      </div>

      {isTyping && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center pointer-events-auto z-50">
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="bg-[#fdfbf7] p-8 rounded-[2rem] shadow-2xl flex flex-col gap-6 w-[440px] border border-white"
          >
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-bold text-[#3e2723] font-serif">초콜릿 판</h2>
              <p className="text-sm text-gray-500">어떤 메시지를 올릴까요?</p>
            </div>

            {/* 멘트 선택 버튼 3개 */}
            <div className="flex flex-col gap-3">
              {PLATE_OPTIONS.map((option) => (
                <button
                  key={option.imageUrl}
                  onClick={() => setSelectedPlate(option.imageUrl)}
                  className={`w-full py-3 px-4 rounded-2xl text-lg font-medium transition-all border-2
                    ${selectedPlate === option.imageUrl
                      ? 'bg-[#3e2723] text-white border-[#3e2723] scale-[1.02] shadow-lg'
                      : 'bg-white text-[#3e2723] border-[#e6b981] hover:border-[#d4a373] hover:bg-[#fdf3e3]'
                    }`}
                >
                  {option.label}
                </button>
              ))}
            </div>

            <div className="flex gap-3">
              <button
                className="flex-1 py-3 rounded-2xl font-medium text-[#3e2723] bg-[#f0e6d3] hover:bg-[#e6d5bb] transition-colors"
                onClick={() => { setIsTyping(false); setSelectedPlate(null); }}
              >
                취소
              </button>
              <button
                disabled={!selectedPlate}
                className={`flex-1 py-3 rounded-2xl font-bold text-white transition-all shadow-md
                  ${selectedPlate
                    ? 'bg-[#d4a373] hover:bg-[#c89053] hover:shadow-lg active:scale-[0.98]'
                    : 'bg-[#d4a373]/40 cursor-not-allowed'
                  }`}
                onClick={handlePlaceplate}
              >
                타르트에 올리기
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

const ToolButton = ({
  tool,
  isSelected,
  onHover,
  onLeave,
}: {
  tool: { id: ToolType; label: string };
  isSelected: boolean;
  onHover: () => void;
  onLeave: () => void;
}) => {
  return (
    <motion.div
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.96 }}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      className={`w-[630px] h-[630px] rounded-[2rem] flex items-center justify-center cursor-pointer border-4 transition-all duration-300 bg-white/70 ${
        isSelected
          ? 'border-[#d4a373] shadow-[#d4a373]/30 shadow-2xl scale-105 bg-white'
          : 'border-transparent hover:border-white hover:bg-white shadow-md'
      }`}
      title={tool.label}
    >
      <ToolIcon type={tool.id} />
    </motion.div>
  );
};

const ToolIcon = ({ type }: { type: ToolType }) => {
  if (type === 'strawberry') {
    return (
      <div className="relative w-[420px] h-[465px] flex items-center justify-center">
        <div
          className="absolute top-0 w-[228px] h-[132px] bg-[#2b9348] rounded-full z-10"
          style={{
            clipPath: 'polygon(50% 0%, 100% 38%, 82% 100%, 50% 70%, 18% 100%, 0% 38%)',
          }}
        />
        <div
          className="w-[336px] h-[384px] rounded-t-full rounded-b-[40%] mt-5"
          style={{
            background: '#d90429',
          }}
        />
      </div>
    );
  }

  if (type === 'blueberry') {
    return (
      <div className="relative w-[390px] h-[390px] flex items-center justify-center">
        <div
          className="absolute top-3 w-[132px] h-[132px] bg-[#14213d] rounded-full z-10 opacity-95"
          style={{
            clipPath:
              'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)',
          }}
        />
        <div
          className="w-[354px] h-[354px] rounded-full"
          style={{
            background: '#1d3557',
          }}
        />
      </div>
    );
  }

  if (type === 'grape') {
    return (
      <div className="relative w-[390px] h-[390px] flex items-center justify-center">
        <div
          className="w-[354px] h-[354px] rounded-full"
          style={{
            background: '#b7e56b',
          }}
        />
      </div>
    );
  }

  if (type?.startsWith('cream')) {
    const colors = {
      'cream-choco': '#8b5a2b',
      'cream-blue': '#a2d2ff',
      'cream-vanilla': '#ffffff',
      'cream-straw': '#ffc8dd',
    };

    const color = colors[type as keyof typeof colors];

    return (
      <div className="relative w-[435px] h-[480px] flex flex-col items-center justify-center -rotate-12">
        <div
          className="w-[348px] h-[348px] rounded-t-full z-10"
          style={{
            background: color,
            clipPath: 'polygon(0% 0%, 100% 0%, 72% 100%, 28% 100%)',
          }}
        />
        <div
          className="w-[120px] h-[120px] -mt-2 z-0"
          style={{
            background: '#bfbfbf',
            clipPath: 'polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)',
          }}
        />
      </div>
    );
  }

  if (type === 'plate') {
    return (
      <div className="relative w-[150px] h-[105px] flex items-center justify-center">
        <div
          className="w-[140px] h-[74px] rounded-sm"
          style={{
            background: '#3e2723',
          }}
        >
          <div className="w-full h-full flex items-center justify-center">
            <div className="w-[92px] h-[8px] bg-[#d4a373] rounded-full" />
          </div>
        </div>
      </div>
    );
  }

  return null;
};

<>
  <style>
    {`
      @font-face {
        font-family: 'Griun';
        src: url('/game/assets/Griun_Myoeunddobak-Rg.ttf') format('truetype');
        font-weight: normal;
        font-style: normal;
      }
    `}
  </style>
  {/* ...기존 return 코드... */}
</>
// ...existing code...