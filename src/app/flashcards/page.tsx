"use client";  
import { useState, useEffect } from "react";  
import { FLASHCARDS } from "@/lib/flashcards";  
import { LESSONS } from "@/lib/lessons";  
import Flashcard from "@/components/Flashcard";  
import { loadProgress, saveProgress } from "@/lib/storage";  
import type { TopicSlug } from "@/types";

export default function FlashcardsPage() {  
  const [topic, setTopic] = useState<TopicSlug | "all">("all");  
  const [count, setCount] = useState(0);

  useEffect(() => {  
    const p = loadProgress();  
    setCount(p.flashcardsReviewed);  
  }, []);

  const cards = FLASHCARDS.filter(c => topic === "all" || c.topic === topic);

  const onReviewed = () => {  
    const p = loadProgress();  
    p.flashcardsReviewed += 1;  
    saveProgress(p);  
    setCount(p.flashcardsReviewed);  
  };

  return (  
    <div className="max-w-3xl mx-auto px-6 py-12">  
      <header className="mb-10 text-center">  
        <span className="text-xs uppercase tracking-widest text-exponential font-sans">Flashcards</span>  
        <h1 className="font-sans text-5xl font-semibold mt-3 mb-3">Flip. Memorize. Repeat.</h1>  
        <p className="text-slate-400 font-serif text-lg">Use arrow keys to navigate. Space to flip.</p>  
        <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs font-sans text-slate-300">  
          Reviewed: <span className="text-paper font-mono">{count}</span>  
        </div>  
      </header>

      <div className="flex flex-wrap justify-center gap-2 mb-8">  
        <button onClick={() => setTopic("all")} className={`px-3 py-1.5 rounded-lg text-xs font-sans transition ${topic === "all" ? "bg-paper text-ink" : "bg-white/5 text-slate-300 hover:bg-white/10"}`}>All</button>  
        {LESSONS.map(l => (  
          <button key={l.slug} onClick={() => setTopic(l.slug)} className={`px-3 py-1.5 rounded-lg text-xs font-sans transition ${topic === l.slug ? "bg-paper text-ink" : "bg-white/5 text-slate-300 hover:bg-white/10"}`}>  
            {l.title}  
          </button>  
        ))}  
      </div>

      <Flashcard cards={cards} onReviewed={onReviewed} />  
    </div>  
  );  
}

