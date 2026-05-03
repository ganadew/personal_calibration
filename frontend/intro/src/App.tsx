import React, { useState, useEffect } from 'react';
import { Check, Crosshair } from 'lucide-react';

export default function App() {
  const [isStarting, setIsStarting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isStarting) {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 2; // Fills up over ~1 second (50 steps * 20ms)
        });
      }, 20);
    } else {
      setProgress(0);
    }
    return () => clearInterval(interval);
  }, [isStarting]);

  const handleStartClick = () => {
    setIsStarting(true);
    // You can add logic here to navigate or start the actual game when progress reaches 100
  };

  return (
    <div className="relative w-full h-screen overflow-hidden flex items-center justify-center font-sans bg-[#d8e8dd]">
      {/* Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0 opacity-80"
        style={{ backgroundImage: `url('/intro_bg.png')` }}
      />
      
      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-[1400px] h-full flex flex-col pt-13 pb-12 px-12">
        
        {/* Title */}
        <div className="w-full text-center mb-10">
          <h1 className="text-5xl md:text-[55px] font-extrabold text-[#192c4a] drop-shadow-sm tracking-tight">
            시선으로 떠나는 나만의 하루!
          </h1>
        </div>

        {/* Content Area */}
        <div className="flex-1 flex relative w-full">
          
          {/* Left Panels */}
          <div className="flex flex-col relative z-10 w-[720px] mt-2 ml-4">
            
            {/* Todo List Panel */}
            <div className="bg-[#ced6e0] rounded-[40px] p-8 shadow-2xl border-[8px] border-[#315287] relative z-10 top-[-20px]">
              <h2 className="text-[35px] font-extrabold text-[#264069] mb-4 text-center tracking-tight">
              ✅ 오늘의 TO-DO LIST 
              </h2>
              
              <div className="flex flex-col gap-4">
                {/* Item 1 */}
                <div className="bg-white rounded-[24px] p-4 flex items-center gap-6 shadow-sm">
                  <div className="w-10 h-10 rounded-xl border-[3px] border-gray-300 flex-shrink-0 " />
                  <img src="/t_icon.png" alt="Tennis" className="w-16 h-16 object-contain drop-shadow-sm" />
                  <span className="text-[30px] font-bold text-gray-800 tracking-tight">테니스 연습: 타겟 맞추기</span>
                </div>
                
                {/* Item 2 */}
                <div className="bg-white rounded-[24px] p-4 flex items-center gap-6 shadow-sm">
                  <div className="w-10 h-10 rounded-xl border-[3px] border-gray-300 flex-shrink-0" />
                  <img src="/ta_icon.png" alt="Tart" className="w-16 h-16 object-contain drop-shadow-sm" />
                  <span className="text-[30px] font-bold text-gray-800 tracking-tight">나만의 타르트 만들기: 데코레이션</span>
                </div>
                
                {/* Item 3 */}
                <div className="bg-white rounded-[24px] p-4 flex items-center gap-6 shadow-sm">
                  <div className="w-10 h-10 rounded-xl border-[3px] border-gray-300 flex-shrink-0" />
                  <img src="/d_icon.png" alt="Notebook" className="w-16 h-16 object-contain drop-shadow-sm" />
                  <span className="text-[30px] font-bold text-gray-800 tracking-tight">하루 마무리: 감정 일기</span>
                </div>
              </div>
            </div>

            {/* How to Play Panel */}
            <div className="absolute -bottom-[-18px] right-[-250px] bg-white/40 backdrop-blur-md rounded-[36px] p-3 shadow-xl border border-white/50 z-20 w-[600px] h-[230px]">
              <h3 className="text-[30px] font-extrabold text-[#1a2b1d] mb-6 text-center tracking-tight">
                 
              </h3>
              <div className="flex items-center justify-center gap-6 mb-6">
                <Crosshair className="w-16 h-13 text-[#315287]" strokeWidth={2} />
                <span className="text-gray-400 font-bold text-3xl">→</span>
                <div className="relative w-16 h-13">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                    <path
                      className="text-[#d1e2d6]"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="5"
                    />
                    <path
                      className="text-[#315287]"
                      strokeDasharray="60, 100"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="5"
                    />
                  </svg>
                </div>
                <span className="text-gray-400 font-bold text-3xl">→</span>
                <div className="w-16 h-16 rounded-full bg-[#315287] flex items-center justify-center shadow-inner">
                  <Check className="w-10 h-10 text-white" strokeWidth={4} />
                </div>
              </div>
              <p className="text-center text-[33px] text-gray-800 font-bold leading-snug tracking-tight">
                원하는 곳을 바라보고, <br /> <span className="text-[#315287]">2초</span> 동안 시선을 고정하세요!
              </p>
            </div>
            
          </div>

          {/* Character */}
          <div className="absolute right-[-600px] bottom-[-120px] w-[1400px] h-[1400px] pointer-events-none z-10">
            <img 
              src="/g_icon.png" 
              alt="Character" 
              className="w-full h-full object-contain object-bottom drop-shadow-2xl"
            />
            
            {/* Dynamic reticle is now at the root level */}
          </div>

        </div>

        {/* Custom Mouse Cursor (Crosshair) */}
        <div 
          className="fixed pointer-events-none z-[100] text-[#315287] opacity-80"
          style={{ 
            left: `${mousePos.x}px`, 
            top: `${mousePos.y}px`,
            transform: 'translate(-50%, -50%)'
          }}
        >
          <Crosshair className="w-16 h-16" strokeWidth={2} />
        </div>

        {/* Start Button */}
        <button 
          onClick={handleStartClick}
          className="absolute bottom-17 right-7 bg-white rounded-full py-6 px-12 flex items-center gap-4 shadow-2xl hover:scale-105 transition-transform z-30 border border-gray-100"
        >
          <div className="relative w-12 h-12">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
              {/* Background circle */}
              <path
                className="text-[#a9b9d1]"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="currentColor"
                strokeWidth="6"
              />
              {/* Progress circle */}
              <path
                className="text-[#315287] transition-all duration-75 ease-linear"
                strokeDasharray={`${progress}, 100`}
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="currentColor"
                strokeWidth="6"
              />
            </svg>
          </div>
          <span className="text-[30px] font-extrabold text-[#2c3e2e] tracking-tight">시작하기</span>
        </button>

      </div>
    </div>
  );
}
