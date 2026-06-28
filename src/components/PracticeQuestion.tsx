"use client";  
import { useState } from "react";  
import { motion, AnimatePresence } from "framer-motion";  
import { Lightbulb, Check, X, ChevronDown, ChevronUp } from "lucide-react";  
import type { Question } from "@/types";  
import { RichText } from "./Math";  
import { checkAnswer } from "@/lib/exam";

interface Props {  
  question: Question;  
  onAnswered?: (correct: boolean) => void;  
}

export default function PracticeQuestion({ question, onAnswered }: Props) {  
  const [user, setUser] = useState("");  
  const [submitted, setSubmitted] = useState(false);  
  const [correct, setCorrect] = useState(false);  
  const [showHint, setShowHint] = useState(false);  
  const [showSteps, setShowSteps] = useState(false);

  const submit = () => {  
    if (!user.trim()) return;  
    const ok = checkAnswer(question, user);  
    setCorrect(ok);  
    setSubmitted(true);  
    onAnswered?.(ok);  
  };

  const reset = () => {  
    setUser(""); setSubmitted(false); setCorrect(false); setShowSteps(false); setShowHint(false);  
  };

  return (  
    <div className="glass rounded-2xl p-6 space-y-4">  
      <div className="flex items-center justify-between">  
        <div className="flex items-center gap-2">  
          <span className={`text-[10px] font-sans uppercase tracking-wider px-2 py-0.5 rounded ${  
            question.difficulty === "easy" ? "bg-success/15 text-success" :  
            question.difficulty === "medium" ? "bg-rational/15 text-rational" :  
            "bg-error/15 text-error"  
          }`}>{question.difficulty}</span>  
          <span className="text-[10px] font-sans uppercase tracking-wider text-slate-500">{question.topic.replace(/-/g, " ")}</span>  
        </div>  
      </div>

      <div className="text-paper font-serif text-lg leading-relaxed">  
        <RichText text={question.prompt} />  
      </div>

      {question.type === "multiple" ? (  
        <div className="grid gap-2">  
          {question.options!.map(opt => {  
            const isCorrect = opt === question.answer;  
            const isSelected = user === opt;  
            return (  
              <button  
                key={opt}  
                disabled={submitted}  
                onClick={() => setUser(opt)}  
                className={`text-left px-4 py-2.5 rounded-lg font-serif border transition-all ${  
                  submitted  
                    ? isCorrect  
                      ? "border-success bg-success/10 text-success"  
                      : isSelected  
                        ? "border-error bg-error/10 text-error"  
                        : "border-white/5 text-slate-400"  
                    : isSelected  
                      ? "border-transform bg-transform/10 text-paper"  
                      : "border-white/10 text-slate-200 hover:border-white/30"  
                }`}  
              >  
                <RichText text={opt} />  
              </button>  
            );  
          })}  
        </div>  
      ) : (  
        <div className="flex gap-2">  
          <input  
            type="text"  
            value={user}  
            disabled={submitted}  
            onChange={(e) => setUser(e.target.value)}  
            onKeyDown={(e) => e.key === "Enter" && submit()}  
            placeholder="Type your answer…"  
            className={`flex-1 bg-navy-900/60 border rounded-lg px-4 py-2.5 font-mono text-paper placeholder-slate-600 outline-none transition-colors ${  
              submitted ? (correct ? "border-success" : "border-error") : "border-white/10 focus:border-transform"  
            }`}  
          />  
          {!submitted && (  
            <button onClick={submit} className="px-5 py-2.5 rounded-lg bg-transform text-paper font-sans text-sm hover:brightness-110 transition">  
              Check  
            </button>  
          )}  
        </div>  
      )}

      <AnimatePresence>  
        {submitted && (  
          <motion.div  
            initial={{ opacity: 0, y: 6 }}  
            animate={{ opacity: 1, y: 0 }}  
            className={`flex items-center gap-2 text-sm font-sans ${correct ? "text-success" : "text-error"}`}  
          >  
            {correct ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}  
            {correct ? "Correct!" : `Not quite — answer: ${question.answer}`}  
            <button onClick={reset} className="ml-auto text-slate-400 hover:text-paper text-xs underline">Try again</button>  
          </motion.div>  
        )}  
      </AnimatePresence>

      <div className="flex flex-wrap gap-2 pt-1">  
        <button  
          onClick={() => setShowHint(!showHint)}  
          className="inline-flex items-center gap-1.5 text-xs font-sans text-rational hover:text-rational/80"  
        >  
          <Lightbulb className="w-3.5 h-3.5" /> {showHint ? "Hide hint" : "Show hint"}  
        </button>  
        <button  
          onClick={() => setShowSteps(!showSteps)}  
          className="inline-flex items-center gap-1.5 text-xs font-sans text-transform hover:text-transform/80"  
        >  
          {showSteps ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}  
          {showSteps ? "Hide solution" : "Worked solution"}  
        </button>  
      </div>

      <AnimatePresence>  
        {showHint && (  
          <motion.div  
            initial={{ opacity: 0, height: 0 }}  
            animate={{ opacity: 1, height: "auto" }}  
            exit={{ opacity: 0, height: 0 }}  
            className="overflow-hidden"  
          >  
            <div className="bg-rational/5 border-l-2 border-rational rounded-r-lg px-4 py-3 text-sm text-slate-200">  
              <RichText text={question.hint} />  
            </div>  
          </motion.div>  
        )}  
      </AnimatePresence>

      <AnimatePresence>  
        {showSteps && (  
          <motion.div  
            initial={{ opacity: 0, height: 0 }}  
            animate={{ opacity: 1, height: "auto" }}  
            exit={{ opacity: 0, height: 0 }}  
            className="overflow-hidden"  
          >  
            <ol className="space-y-2 bg-navy-900/40 rounded-lg p-4 border border-white/5">  
              {question.steps.map((s, i) => (  
                <li key={i} className="flex gap-3 text-sm">  
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-transform/20 text-transform text-xs flex items-center justify-center font-mono">{i+1}</span>  
                  <span className="text-slate-200"><RichText text={s} /></span>  
                </li>  
              ))}  
            </ol>  
          </motion.div>  
        )}  
      </AnimatePresence>  
    </div>  
  );  
}

