export type TopicSlug =  
  | "function-basics"  
  | "transformations"  
  | "quadratics"  
  | "exponentials"  
  | "rationals"  
  | "absolute-value"  
  | "inverses"  
  | "piecewise"
  | "operations"
  | "trigonometry"
  | "sequences";
export type Difficulty = "easy" | "medium" | "hard";

export interface Concept {  
  heading: string;  
  visual: string;  
  algebraic: string;  
  formula?: string;  
  notes?: string[];  
}

export interface DesmosState {  
  expressions: { latex: string; color?: string; hidden?: boolean; slider?: { min: string; max: string; step: string } }[];  
  bounds?: { left: number; right: number; bottom: number; top: number };  
}

export interface Lesson {  
  slug: TopicSlug;  
  title: string;  
  tagline: string;  
  accent: string;  
  icon: string;  
  desmos: DesmosState;  
  concepts: Concept[];  
  keyFormulas: { name: string; latex: string; note: string }[];  
}

export interface Question {  
  id: string;  
  topic: TopicSlug;  
  difficulty: Difficulty;  
  prompt: string;  
  type: "multiple" | "numeric" | "expression";  
  options?: string[];  
  answer: string;  
  acceptable?: string[];  
  hint: string;  
  steps: string[];  
}

export interface Formula {  
  id: string;  
  name: string;  
  category: TopicSlug | "general";  
  latex: string;  
  variables: { symbol: string; meaning: string; unit?: string }[];  
  description: string;  
}

export interface Flashcard {  
  id: string;  
  topic: TopicSlug;  
  front: string;  
  back: string;  
}

export interface ProgressState {  
  lessonsCompleted: TopicSlug[];  
  practiceScores: { topic: TopicSlug; difficulty: Difficulty; correct: number; total: number; ts: number }[];  
  examScores: { id: string; ts: number; correct: number; total: number; perTopic: Record<string, { correct: number; total: number }> }[];  
  flashcardsReviewed: number;  
  mastery: Record<TopicSlug, number>;  
}

