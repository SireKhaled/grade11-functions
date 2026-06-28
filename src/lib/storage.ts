"use client";  
import type { ProgressState, TopicSlug } from "@/types";

const KEY = "g11f_progress_v1";

const empty: ProgressState = {  
  lessonsCompleted: [],  
  practiceScores: [],  
  examScores: [],  
  flashcardsReviewed: 0,  
  mastery: {} as Record<TopicSlug, number>,  
};

export function loadProgress(): ProgressState {  
  if (typeof window === "undefined") return empty;  
  try {  
    const raw = localStorage.getItem(KEY);  
    if (!raw) return empty;  
    return { ...empty, ...(JSON.parse(raw) as ProgressState) };  
  } catch {  
    return empty;  
  }  
}

export function saveProgress(p: ProgressState) {  
  if (typeof window === "undefined") return;  
  localStorage.setItem(KEY, JSON.stringify(p));  
  window.dispatchEvent(new Event("g11f-progress"));  
}

export function resetProgress() {  
  if (typeof window === "undefined") return;  
  localStorage.removeItem(KEY);  
  window.dispatchEvent(new Event("g11f-progress"));  
}

export function computeMastery(p: ProgressState): Record<TopicSlug, number> {  
  const topics: TopicSlug[] = [  
    "function-basics","transformations","quadratics","exponentials","rationals",  
    "absolute-value","inverses","piecewise","operations",
    "trigonometry",
    "sequences",
  ];  
  const out = {} as Record<TopicSlug, number>;  
  for (const t of topics) {  
    const lessonDone = p.lessonsCompleted.includes(t) ? 25 : 0;  
    const practice = p.practiceScores.filter(s => s.topic === t);  
    const practiceScore = practice.length  
      ? Math.min(50, (practice.reduce((a,b)=>a+b.correct/b.total,0)/practice.length)*50)  
      : 0;  
    const exam = p.examScores.flatMap(e => Object.entries(e.perTopic).filter(([k])=>k===t));  
    const examScore = exam.length  
      ? Math.min(25, (exam.reduce((a,[,v])=>a+v.correct/v.total,0)/exam.length)*25)  
      : 0;  
    out[t] = Math.round(lessonDone + practiceScore + examScore);  
  }  
  return out;  
}

