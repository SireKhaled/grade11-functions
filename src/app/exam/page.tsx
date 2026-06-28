"use client";  
import { useState, useEffect } from "react";  
import { motion, AnimatePresence } from "framer-motion";  
import { generateExam, EXAM_CONFIG, checkAnswer } from "@/lib/exam";  
import { loadProgress, saveProgress } from "@/lib/storage";  
import type { Question } from "@/types";  
import { RichText } from "@/components/Math";  
import { Clock, Trophy, RotateCcw, Play } from "lucide-react";

type Phase = "intro" | "taking" | "results";

export default function ExamPage() {  
  const [phase, setPhase] = useState<Phase>("intro");  
  const [questions, setQuestions] = useState<Question[]>([]);  
  const [answers, setAnswers] = useState<Record<string, string>>({});  
  const [timeLeft, setTimeLeft] = useState(EXAM_CONFIG.durationMinutes * 60);  
  const [results, setResults] = useState<{ correct: number; perTopic: Record<string, { correct: number; total: number }> } | null>(null);

  useEffect(() => {  
    if (phase !== "taking") return;  
    if (timeLeft <= 0) { finish(); return; }  
    const t = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);  
    return () => clearTimeout(t);  
  }, [phase, timeLeft]);

  const start = () => {  
    const qs = generateExam();  
    setQuestions(qs);  
    setAnswers({});  
    setTimeLeft(EXAM_CONFIG.durationMinutes * 60);  
    setPhase("taking");  
  };

  const finish = () => {  
    let correct = 0;  
    const perTopic: Record<string, { correct: number; total: number }> = {};  
    questions.forEach(q => {  
      perTopic[q.topic] = perTopic[q.topic] || { correct: 0, total: 0 };  
      perTopic[q.topic].total += 1;  
      const userAns = answers[q.id] || "";  
      if (checkAnswer(q, userAns)) { correct += 1; perTopic[q.topic].correct += 1; }  
    });  
    setResults({ correct, perTopic });  
    setPhase("results");

    const p = loadProgress();  
    p.examScores.push({  
      id: `exam-${Date.now()}`,  
      ts: Date.now(),  
      correct,  
      total: questions.length,  
      perTopic,  
    });  
    saveProgress(p);  
  };

  const formatTime = (s: number) => `${Math.floor(s/60)}:${String(s%60).padStart(2, "0")}`;

  return (  
    <div className="max-w-5xl mx-auto px-6 py-12">  
      <header className="mb-10">  
        <span className="text-xs uppercase tracking-widest text-error font-sans">Exam Mode</span>  
        <h1 className="font-sans text-5xl font-semibold mt-3 mb-3">Full Functions practice test.</h1>  
        <p className="text-slate-400 font-serif text-lg">{EXAM_CONFIG.totalQuestions} questions · {EXAM_CONFIG.durationMinutes} minutes · auto-graded</p>  
      </header>

      <AnimatePresence mode="wait">  
        {phase === "intro" && (  
          <motion.div key="intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="glass rounded-2xl p-8 text-center">  
            <Trophy className="w-12 h-12 text-exponential mx-auto mb-4" />  
            <h2 className="font-sans text-2xl text-paper mb-3">Ready?</h2>  
            <p className="text-slate-400 font-serif mb-6 max-w-md mx-auto">  
              You'll get {EXAM_CONFIG.totalQuestions} randomized questions across all 9 topics. The timer starts when you click begin. Type or select answers — your work is saved as you go.  
            </p>  
            <button onClick={start} className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-paper text-ink font-sans font-medium hover:scale-[1.02] transition">  
              <Play className="w-4 h-4" /> Begin exam  
            </button>  
          </motion.div>  
        )}

        {phase === "taking" && (  
          <motion.div key="taking" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>  
            <div className="sticky top-20 z-30 glass rounded-xl p-4 mb-6 flex items-center justify-between">  
              <span className="text-sm font-sans text-slate-300">  
                Answered {Object.keys(answers).length} / {questions.length}  
              </span>  
              <div className={`flex items-center gap-2 font-mono ${timeLeft < 60 ? "text-error" : "text-paper"}`}>  
                <Clock className="w-4 h-4" /> {formatTime(timeLeft)}  
              </div>  
              <button onClick={finish} className="px-4 py-1.5 rounded-lg bg-success text-paper text-sm font-sans hover:brightness-110 transition">  
                Submit  
              </button>  
            </div>

            <div className="grid gap-4">  
              {questions.map((q, i) => (  
                <ExamQuestion  
                  key={q.id}  
                  index={i + 1}  
                  question={q}  
                  value={answers[q.id] || ""}  
                  onChange={(v) => setAnswers(prev => ({ ...prev, [q.id]: v }))}  
                />  
              ))}  
            </div>  
          </motion.div>  
        )}

        {phase === "results" && results && (  
          <motion.div key="results" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">  
            <div className="glass rounded-2xl p-8 text-center">  
              <div className="text-6xl font-sans font-bold text-paper mb-2">  
                {Math.round((results.correct / questions.length) * 100)}%  
              </div>  
              <p className="text-slate-400 font-serif">  
                {results.correct} of {questions.length} correct  
              </p>  
              <button onClick={() => setPhase("intro")} className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl glass text-paper font-sans hover:bg-white/10 transition">  
                <RotateCcw className="w-4 h-4" /> New exam  
              </button>  
            </div>

            <div>  
              <h3 className="font-sans text-sm uppercase tracking-wider text-slate-400 mb-3">Per-topic breakdown</h3>  
              <div className="grid md:grid-cols-3 gap-3">  
                {Object.entries(results.perTopic).map(([topic, stats]) => {  
                  const pct = Math.round((stats.correct / stats.total) * 100);  
                  return (  
                    <div key={topic} className="glass rounded-xl p-4">  
                      <div className="capitalize text-sm font-sans text-paper mb-1">{topic.replace(/-/g, " ")}</div>  
                      <div className="font-mono text-2xl text-paper mb-2">{pct}%</div>  
                      <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">  
                        <div className={`h-full ${pct >= 70 ? "bg-success" : pct >= 40 ? "bg-rational" : "bg-error"}`} style={{ width: `${pct}%` }} />  
                      </div>  
                      <div className="text-xs text-slate-500 font-sans mt-1">{stats.correct}/{stats.total}</div>  
                    </div>  
                  );  
                })}  
              </div>  
            </div>

            <div>  
              <h3 className="font-sans text-sm uppercase tracking-wider text-slate-400 mb-3">Review</h3>  
              <div className="grid gap-4">  
                {questions.map((q, i) => {  
                  const userAns = answers[q.id] || "(blank)";  
                  const correct = checkAnswer(q, userAns);  
                  return (  
                    <div key={q.id} className={`glass rounded-2xl p-5 border-l-2 ${correct ? "border-success" : "border-error"}`}>  
                      <div className="flex items-start justify-between gap-3 mb-2">  
                        <span className="text-xs font-sans text-slate-500">Q{i+1}</span>  
                        <span className={`text-xs font-sans ${correct ? "text-success" : "text-error"}`}>{correct ? "Correct" : "Incorrect"}</span>  
                      </div>  
                      <div className="text-paper font-serif mb-2"><RichText text={q.prompt} /></div>  
                      <div className="text-xs font-sans text-slate-400">  
                        Your answer: <span className={correct ? "text-success" : "text-error"}><RichText text={userAns} /></span>  
                        {!correct && <> · Correct: <span className="text-success"><RichText text={q.answer} /></span></>}  
                      </div>  
                    </div>  
                  );  
                })}  
              </div>  
            </div>  
          </motion.div>  
        )}  
      </AnimatePresence>  
    </div>  
  );  
}

function ExamQuestion({ index, question, value, onChange }: { index: number; question: Question; value: string; onChange: (v: string) => void }) {  
  return (  
    <div className="glass rounded-2xl p-5">  
      <div className="flex items-center justify-between mb-3">  
        <span className="text-xs font-sans text-slate-500">Question {index}</span>  
        <span className={`text-[10px] font-sans uppercase tracking-wider px-2 py-0.5 rounded ${  
          question.difficulty === "easy" ? "bg-success/15 text-success" :  
          question.difficulty === "medium" ? "bg-rational/15 text-rational" : "bg-error/15 text-error"  
        }`}>{question.difficulty}</span>  
      </div>  
      <div className="text-paper font-serif text-lg mb-4"><RichText text={question.prompt} /></div>  
      {question.type === "multiple" ? (  
        <div className="grid gap-2">  
          {question.options!.map(opt => (  
            <button key={opt} onClick={() => onChange(opt)}  
              className={`text-left px-4 py-2.5 rounded-lg font-serif border transition-all ${value === opt ? "border-transform bg-transform/10 text-paper" : "border-white/10 text-slate-200 hover:border-white/30"}`}>  
              <RichText text={opt} />  
            </button>  
          ))}  
        </div>  
      ) : (  
        <input  
          type="text"  
          value={value}  
          onChange={(e) => onChange(e.target.value)}  
          placeholder="Type your answer…"  
          className="w-full bg-navy-900/60 border border-white/10 rounded-lg px-4 py-2.5 font-mono text-paper placeholder-slate-600 outline-none focus:border-transform"  
        />  
      )}  
    </div>  
  );  
}

