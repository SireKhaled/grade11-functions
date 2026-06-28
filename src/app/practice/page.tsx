"use client";  
import { useState, useEffect, Suspense } from "react";  
import { useSearchParams } from "next/navigation";  
import { QUESTIONS } from "@/lib/questions";  
import { LESSONS } from "@/lib/lessons";  
import { loadProgress, saveProgress } from "@/lib/storage";  
import PracticeQuestion from "@/components/PracticeQuestion";  
import type { Difficulty, TopicSlug } from "@/types";  
import { motion } from "framer-motion";

function PracticeInner() {  
  const sp = useSearchParams();  
  const initialTopic = (sp.get("topic") as TopicSlug) || "all";  
  const [topic, setTopic] = useState<TopicSlug | "all">(initialTopic);  
  const [difficulty, setDifficulty] = useState<Difficulty | "all">("all");  
  const [answered, setAnswered] = useState<{ id: string; correct: boolean }[]>([]);

  const filtered = QUESTIONS.filter(q =>  
    (topic === "all" || q.topic === topic) && (difficulty === "all" || q.difficulty === difficulty)  
  );

  const recordAnswer = (id: string, correct: boolean, qtopic: TopicSlug, qdiff: Difficulty) => {  
    if (answered.find(a => a.id === id)) return;  
    setAnswered(prev => [...prev, { id, correct }]);  
    const p = loadProgress();  
    p.practiceScores.push({ topic: qtopic, difficulty: qdiff, correct: correct ? 1 : 0, total: 1, ts: Date.now() });  
    saveProgress(p);  
  };

  const correct = answered.filter(a => a.correct).length;

  return (  
    <div className="max-w-5xl mx-auto px-6 py-12">  
      <header className="mb-10">  
        <span className="text-xs uppercase tracking-widest text-transform font-sans">Practice</span>  
        <h1 className="font-sans text-5xl font-semibold mt-3 mb-3">Drill until it's automatic.</h1>  
        <p className="text-slate-400 font-serif text-lg">Filter by topic and difficulty. Every question has hints and worked solutions.</p>  
      </header>

      <div className="glass rounded-2xl p-5 mb-8 space-y-4">  
        <div>  
          <div className="text-xs uppercase tracking-wider text-slate-500 font-sans mb-2">Topic</div>  
          <div className="flex flex-wrap gap-2">  
            <button onClick={() => setTopic("all")} className={`px-3 py-1.5 rounded-lg text-xs font-sans transition ${topic === "all" ? "bg-paper text-ink" : "bg-white/5 text-slate-300 hover:bg-white/10"}`}>All</button>  
            {LESSONS.map(l => (  
              <button key={l.slug} onClick={() => setTopic(l.slug)} className={`px-3 py-1.5 rounded-lg text-xs font-sans transition capitalize ${topic === l.slug ? "bg-paper text-ink" : "bg-white/5 text-slate-300 hover:bg-white/10"}`}>  
                {l.title}  
              </button>  
            ))}  
          </div>  
        </div>  
        <div>  
          <div className="text-xs uppercase tracking-wider text-slate-500 font-sans mb-2">Difficulty</div>  
          <div className="flex gap-2">  
            {(["all", "easy", "medium", "hard"] as const).map(d => (  
              <button key={d} onClick={() => setDifficulty(d)} className={`px-3 py-1.5 rounded-lg text-xs font-sans capitalize transition ${difficulty === d ? "bg-paper text-ink" : "bg-white/5 text-slate-300 hover:bg-white/10"}`}>  
                {d}  
              </button>  
            ))}  
          </div>  
        </div>  
      </div>

      {answered.length > 0 && (  
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-xl p-4 mb-6 flex items-center justify-between">  
          <span className="text-sm font-sans text-slate-300">Answered {answered.length} · Correct {correct}</span>  
          <span className="font-mono text-paper text-lg">{Math.round((correct / answered.length) * 100)}%</span>  
        </motion.div>  
      )}

      <div className="grid gap-4">  
        {filtered.map(q => (  
          <PracticeQuestion  
            key={q.id}  
            question={q}  
            onAnswered={(c) => recordAnswer(q.id, c, q.topic, q.difficulty)}  
          />  
        ))}  
        {filtered.length === 0 && (  
          <div className="glass rounded-2xl p-12 text-center text-slate-400 font-serif">No questions match this filter.</div>  
        )}  
      </div>  
    </div>  
  );  
}

export default function PracticePage() {  
  return (  
    <Suspense fallback={<div className="max-w-5xl mx-auto px-6 py-12">Loading…</div>}>  
      <PracticeInner />  
    </Suspense>  
  );  
}

