export type Emotion = '행복' | '평범' | '피곤' | '짜증' | '슬픔';

export interface DiaryData {
  food: string;
  emotion: Emotion | null;
  moment: string | null;
}

export type AppScreen = 'start' | 'diary' | 'transforming' | 'orbit';
