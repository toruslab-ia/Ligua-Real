
export enum InputType {
  TEXT = 'TEXT',
  PDF = 'PDF',
  IMAGE = 'IMAGE',
  YOUTUBE = 'YOUTUBE'
}

export interface VerbInfo {
  infinitive: string;
  meaning: string;
  tenseUsed: string;
  reason: string;
  examples: string[];
}

export interface LessonSentence {
  original: string;
  translation: string;
  grammarExplanation: string;
  verbs: VerbInfo[];
}

export interface StudyPlan {
  theme: string;
  complexity: 'Iniciante' | 'Intermediário' | 'Avançado';
  sentences: LessonSentence[];
}

export interface AppState {
  view: 'landing' | 'processing' | 'study';
  studyPlan: StudyPlan | null;
  currentIndex: number;
}
