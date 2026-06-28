import type { Question } from "@/types";  
import { QUESTIONS } from "./questions";

export interface ExamConfig {  
  totalQuestions: number;  
  durationMinutes: number;  
}

export const EXAM_CONFIG: ExamConfig = {  
  totalQuestions: 15,  
  durationMinutes: 30,  
};

export function generateExam(seed?: number): Question[] {  
  const topics = Array.from(new Set(QUESTIONS.map(q => q.topic)));  
  const difficulties: Question["difficulty"][] = ["easy", "medium", "hard"];  
  const targetPerTopic = Math.floor(EXAM_CONFIG.totalQuestions / topics.length);

  const rng = seed != null ? mulberry32(seed) : mulberry32(Date.now());  
  const pool = [...QUESTIONS];  
  const picked: Question[] = [];  
  const usedIds = new Set<string>();

  for (const topic of topics) {  
    for (let i = 0; i < targetPerTopic; i++) {  
      const diff = difficulties[Math.floor(rng() * 3)];  
      const candidates = pool.filter(q => q.topic === topic && q.difficulty === diff && !usedIds.has(q.id));  
      const fallback = pool.filter(q => q.topic === topic && !usedIds.has(q.id));  
      const choice = (candidates.length ? candidates : fallback)[Math.floor(rng() * (candidates.length || fallback.length))];  
      if (choice) { picked.push(choice); usedIds.add(choice.id); }  
    }  
  }  
  while (picked.length < EXAM_CONFIG.totalQuestions) {  
    const remaining = pool.filter(q => !usedIds.has(q.id));  
    if (!remaining.length) break;  
    const choice = remaining[Math.floor(rng() * remaining.length)];  
    picked.push(choice); usedIds.add(choice.id);  
  }  
  return picked.slice(0, EXAM_CONFIG.totalQuestions);  
}

function mulberry32(a: number) {  
  return function () {  
    a |= 0; a = (a + 0x6D2B79F5) | 0;  
    let t = Math.imul(a ^ (a >>> 15), 1 | a);  
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;  
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;  
  };  
}

export function normalize(s: string): string {  
  return s.toLowerCase().replace(/\s+/g, "").replace(/\\,/g, "").replace(/\\!/g, "").replace(/[{}]/g, "").replace(/\^/g, "^").replace(/\\frac/g, "").replace(/\\sqrt/g, "").replace(/\\cdot/g, "*").replace(/\\ne/g, "!=").replace(/\\neq/g, "!=").replace(/\\ge/g, ">=").replace(/\\le/g, "<=").replace(/\\pm/g, "+-").replace(/\\to/g, "->").replace(/\\in/g, "in").replace(/\\mathbb\{[^}]*\}/g, "").replace(/\\text\{[^}]*\}/g, "").replace(/\\circ/g, "o").replace(/[()]/g, "").replace(/,/g, ",").replace(/,/g, "");  
}

export function checkAnswer(q: Question, user: string): boolean {  
  if (q.type === "multiple") return user.trim() === q.answer.trim();  
  const target = normalize(q.answer);  
  const userN = normalize(user);  
  if (userN === target) return true;  
  if (q.acceptable) return q.acceptable.some(a => normalize(a) === userN);  
  return false;  
}

