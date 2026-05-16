'use client';
import React, { createContext, useContext, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

export type ToolType =
  | 'strawberry'
  | 'blueberry'
  | 'grape'
  | 'cream-choco'
  | 'cream-blue'
  | 'cream-vanilla'
  | 'cream-straw'
  | 'plate'
  | null;

export interface Decoration {
  id: string;
  type: ToolType;
  position: [number, number, number];
  rotation: [number, number, number];
  scale: number;
  layer: 'base' | 'cream' | 'top';
  imageUrl?: string; // 추가: 초콜릿 판 PNG 경로
}

export type GameState =
  | 'IDLE'
  | 'INGREDIENT_SELECTED'
  | 'PLACING_FRUIT'
  | 'CREAM_SELECTED'
  | 'PIPING_CREAM'
  | 'COMPLETE';

interface GameContextType {
  selectedTool: ToolType;
  setSelectedTool: (tool: ToolType) => void;
  decorations: Decoration[];
  addDecoration: (dec: Omit<Decoration, 'id'>) => void;
  plateText: string;
  setPlateText: (text: string) => void;
  gameState: GameState;
  setGameState: (state: GameState) => void;
  resetGame: () => void;
}

const GameContext = createContext<GameContextType | null>(null);

export const useGame = () => {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('Missing GameProvider');
  return ctx;
};

export const GameProvider = ({ children }: { children: React.ReactNode }) => {
  const [selectedTool, setSelectedTool] = useState<ToolType>(null);
  const [decorations, setDecorations] = useState<Decoration[]>([]);
  const [plateText, setPlateText] = useState('');
  const [gameState, setGameState] = useState<GameState>('IDLE');

  const addDecoration = (dec: Omit<Decoration, 'id'>) => {
    setDecorations((prev) => [...prev, { ...dec, id: uuidv4() }]);
  };

  const resetGame = () => {
    setSelectedTool(null);
    setDecorations([]);
    setPlateText('');
    setGameState('IDLE');
  };

  return (
    <GameContext.Provider
      value={{
        selectedTool,
        setSelectedTool,
        decorations,
        addDecoration,
        plateText,
        setPlateText,
        gameState,
        setGameState,
        resetGame,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};