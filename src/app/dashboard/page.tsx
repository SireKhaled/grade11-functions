"use client";  
import { useState, useEffect } from "react";  
import { loadProgress, computeMastery, resetProgress } from "@/lib/storage";  
import { LESSONS } from "@/lib/lessons";  
import ProgressRing from "@/components/ProgressRing";  
import Link from "next/link";  
import { Award, TrendingUp, AlertCircle, CheckCircle2, RotateCcw } from "lucide-react";  
import type { ProgressState, TopicSlug } from "@/types";

const accentHex: Record<string, string> = {  
  transform: "#3B82F6", quadratic: "#A855F7", exponential: "#22C55E",  
  rational: "#F97316", absolute: "#EC4899", inverse: "#14B8A6",  
  piecewise: "#EAB308", operations: "#8B5CF6",  
};

export default function DashboardPage() {  
  const [progress, setProgress] = useState<ProgressState | null>(null);

  useEffect(() => {  
    const update = () => setProgress(loadProgress());  
    update();  
    window.addEventListener("g11f-progress", update);  
    return () => window.removeEventListener("g11f-progress", update);  
  }, []);

  if (!progress) return null;  
  const mastery = computeMastery(progress);  
  const overall = Math.round(Object.values(mastery).reduce((a,b)=>a+b,0) / Object.values(mastery).length);

  const sorted = Object.entries(mastery).sort((a,b) => b[1] - a[1]);  
  const strong = sorted.slice(0, 3).filter(([,v]) => v > 0);  
  const weak = sorted.slice(-3).filter(([,v]) => v < 70).reverse();

  const avgExam = progress.examScores.length  
    ? Math.round(progress.examScores.reduce((a,e)=>a+e.correct/e.total,0)/progress.examScores.length * 100)  
    : 0;

  const reset = () => {  
    if (confirm("Reset all progress? This cannot be undone.")) {  
      resetProgress();  
      setProgress(loadProgress());  
    }  
  };

  return (  
    <div className="max-w-6xl mx-auto px-6 py-12">  
      <header className="mb-10 flex items-end justify-between">  
        <div>  
          <span className="text-xs uppercase tracking-widest text-transform font-sans">Dashboard</span>  
          <h1 className="font-sans text-5xl font-semibold mt-3">Your mastery, at a glance.</h1>  
        </div>  
        <button onClick={reset} className="inline-flex items-center gap-1.5 text-xs font-sans text-slate-400 hover:text-error transition">  
          <RotateCcw className="w-3.5 h-3.5" /> Reset  
        </button>  
      </header>

      <div className="grid md:grid-cols-4 gap-4 mb-10">  
        <div className="glass rounded-2xl p-6 flex items-center gap-4">  
          <ProgressRing value={overall} size={88} stroke={6} color="#3B82F6" />  
          <div>  
            <div className="text-xs uppercase tracking-wider text-slate-500 font-sans">Overall mastery</div>  
            <div className="font-sans text-2xl text-paper">{overall}%</div>  
          </div>  
        </div>

        <StatCard icon={CheckCircle2} label="Lessons completed" value={`${progress.lessonsCompleted.length} / ${LESSONS.length}`} color="#22C55E" />  
        <StatCard icon={Award} label="Average exam score" value={`${avgExam}%`} color="#A855F7" />  
        <StatCard icon={TrendingUp} label="Flashcards reviewed" value={`${progress.flashcardsReviewed}`} color="#F97316" />  
      </div>

      <section className="mb-10">  
        <h2 className="font-sans text-sm uppercase tracking-wider text-slate-400 mb-4">Per-topic mastery</h2>  
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">  
          {LESSONS.map(l => {  
            const m = mastery[l.slug as TopicSlug] || 0;  
            const color = accentHex[l.accent];  
            return (  
              <Link key={l.slug} href={`/lessons/${l.slug}`} className="glass rounded-2xl p-5 hover:bg-white/5 transition group">  
                <div className="flex items-center justify-between mb-3">  
                  <div className="flex items-center gap-2">  
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center font-sans font-bold text-paper text-sm" style={{ backgroundColor: color + "30", color }}>  
                      {l.icon}  
                    </div>  
                    <span className="font-sans text-sm text-paper">{l.title}</span>  
                  </div>  
                  <span className="font-mono text-paper text-sm">{m}%</span>  
                </div>  
                <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">  
                  <div className="h-full transition-all" style={{ width: `${m}%`, backgroundColor: color }} />  
                </div>  
              </Link>  
            );  
          })}  
        </div>  
      </section>

      <div className="grid md:grid-cols-2 gap-4 mb-10">  
        <div className="glass rounded-2xl p-6">  
          <div className="flex items-center gap-2 mb-4">  
            <Award className="w-4 h-4 text-success" />  
            <h3 className="font-sans text-sm uppercase tracking-wider text-slate-400">Strongest topics</h3>  
          </div>  
          {strong.length ? strong.map(([t, v]) => (  
            <div key={t} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">  
              <span className="text-sm font-serif text-paper capitalize">{t.replace(/-/g," ")}</span>  
              <span className="font-mono text-success text-sm">{v}%</span>  
            </div>  
          )) : <p className="text-sm text-slate-500 font-serif">Complete a lesson or practice to see this.</p>}  
        </div>

        <div className="glass rounded-2xl p-6">  
          <div className="flex items-center gap-2 mb-4">  
            <AlertCircle className="w-4 h-4 text-error" />  
            <h3 className="font-sans text-sm uppercase tracking-wider text-slate-400">Focus areas</h3>  
          </div>  
          {weak.length ? weak.map(([t, v]) => (  
            <Link key={t} href={`/lessons/${t}`} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0 group">  
              <span className="text-sm font-serif text-paper capitalize group-hover:text-transform transition">{t.replace(/-/g," ")}</span>  
              <span className="font-mono text-rational text-sm">{v}%</span>  
            </Link>  
          )) : <p className="text-sm text-slate-500 font-serif">All topics above 70%. Excellent!</p>}  
        </div>  
      </div>

      {progress.examScores.length > 0 && (  
        <section>  
          <h2 className="font-sans text-sm uppercase tracking-wider text-slate-400 mb-4">Recent exam attempts</h2>  
          <div className="glass rounded-2xl divide-y divide-white/5">  
            {progress.examScores.slice(-5).reverse().map(e => (  
              <div key={e.id} className="p-4 flex items-center justify-between">  
                <span className="text-sm font-sans text-slate-300">{new Date(e.ts).toLocaleDateString()} · {new Date(e.ts).toLocaleTimeString()}</span>  
                <span className="font-mono text-paper">{Math.round(e.correct/e.total*100)}% <span className="text-slate-500">({e.correct}/{e.total})</span></span>  
              </div>  
            ))}  
          </div>  
        </section>  
      )}  
    </div>  
  );  
}

function StatCard({ icon: Icon, label, value, color }: { icon: any; label: string; value: string; color: string }) {  
  return (  
    <div className="glass rounded-2xl p-5">  
      <div className="w-9 h-9 rounded-lg flex items-center justify-center mb-3" style={{ backgroundColor: color + "20" }}>  
        <Icon className="w-4 h-4" style={{ color }} />  
      </div>  
      <div className="text-xs uppercase tracking-wider text-slate-500 font-sans mb-1">{label}</div>  
      <div className="font-sans text-2xl text-paper">{value}</div>  
    </div>  
  );  
}
