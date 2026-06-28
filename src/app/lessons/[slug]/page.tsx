"use client";  
import { useEffect, useState } from "react";  
import Link from "next/link";  
import { motion } from "framer-motion";  
import { ArrowLeft, ArrowRight, Check, BookOpen, Sigma } from "lucide-react";  
import { getLesson } from "@/lib/lessons";  
import { getQuestions } from "@/lib/questions";  
import { loadProgress, saveProgress } from "@/lib/storage";  
import type { ProgressState } from "@/types";  
import DesmosCalculator from "@/components/DesmosCalculator";  
import PracticeQuestion from "@/components/PracticeQuestion";  
import { RichText, MB } from "@/components/Math";

export default function LessonPage({ params }: { params: { slug: string } }) {  
  const { slug } = params;  
  const lesson = getLesson(slug);  
  const [progress, setProgress] = useState<ProgressState | null>(null);

  useEffect(() => {  
    setProgress(loadProgress());  
  }, []);

  if (!lesson) {  
    return (  
      <div className="max-w-3xl mx-auto px-6 py-24 text-center">  
        <h1 className="font-sans text-3xl text-paper mb-4">Lesson not found</h1>  
        <Link href="/lessons" className="text-transform underline">← Back to all lessons</Link>  
      </div>  
    );  
  }

  const isComplete = progress?.lessonsCompleted.includes(lesson.slug);  
  const practiceQuestions = getQuestions(lesson.slug).slice(0, 5);

  const markComplete = () => {  
    const p = loadProgress();  
    if (!p.lessonsCompleted.includes(lesson.slug)) {  
      p.lessonsCompleted.push(lesson.slug);  
      saveProgress(p);  
      setProgress({ ...p });  
    }  
  };

  return (  
    <div className="max-w-7xl mx-auto px-6 py-12">  
      <Link href="/lessons" className="inline-flex items-center gap-1 text-sm font-sans text-slate-400 hover:text-paper mb-6">  
        <ArrowLeft className="w-4 h-4" /> All lessons  
      </Link>

      <header className="mb-10">  
        <div className="flex items-center gap-3 mb-4">  
          <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br from-${lesson.accent} to-${lesson.accent}-400 flex items-center justify-center font-sans font-bold text-paper text-xl`}>  
            {lesson.icon}  
          </div>  
          <div>  
            <h1 className="font-sans text-4xl font-semibold text-paper">{lesson.title}</h1>  
            <p className="text-slate-400 font-serif">{lesson.tagline}</p>  
          </div>  
        </div>  
      </header>

      <div className="grid lg:grid-cols-2 gap-6 mb-12">  
        <div className="space-y-4">  
          <h2 className="font-sans text-sm uppercase tracking-wider text-slate-400 flex items-center gap-2">  
            <BookOpen className="w-4 h-4" /> Interactive graph  
          </h2>  
          <DesmosCalculator state={lesson.desmos} height={520} />  
          <p className="text-xs text-slate-500 font-serif">  
            Drag the sliders in the Desmos graph. Watch how each parameter reshapes the curve in real time.  
          </p>  
        </div>

        <div className="space-y-4">  
          <h2 className="font-sans text-sm uppercase tracking-wider text-slate-400 flex items-center gap-2">  
            <Sigma className="w-4 h-4" /> Concepts  
          </h2>  
          <div className="space-y-3">  
            {lesson.concepts.map((c, i) => (  
              <motion.div  
                key={i}  
                initial={{ opacity: 0, y: 8 }}  
                whileInView={{ opacity: 1, y: 0 }}  
                viewport={{ once: true }}  
                transition={{ delay: i * 0.05 }}  
                className="glass rounded-2xl p-5"  
              >  
                <h3 className="font-sans font-medium text-paper mb-2">{c.heading}</h3>  
                <p className="text-sm text-slate-300 font-serif leading-relaxed mb-2">  
                  <span className="text-transform font-sans text-xs uppercase tracking-wider mr-2">Visual</span>  
                  <RichText text={c.visual} />  
                </p>  
                <p className="text-sm text-slate-300 font-serif leading-relaxed mb-3">  
                  <span className="text-quadratic font-sans text-xs uppercase tracking-wider mr-2">Algebra</span>  
                  <RichText text={c.algebraic} />  
                </p>  
                {c.formula && (  
                  <div className="bg-navy-900/60 rounded-lg px-4 py-2.5 text-paper overflow-x-auto">  
                    <MB>{c.formula}</MB>  
                  </div>  
                )}  
                {c.notes && (  
                  <ul className="mt-3 space-y-1">  
                    {c.notes.map((n, j) => (  
                      <li key={j} className="text-xs text-slate-400 font-serif flex gap-2">  
                        <span className="text-transform">•</span> <RichText text={n} />  
                      </li>  
                    ))}  
                  </ul>  
                )}  
              </motion.div>  
            ))}  
          </div>  
        </div>  
      </div>

      <section className="mb-12">  
        <h2 className="font-sans text-sm uppercase tracking-wider text-slate-400 mb-4">Key formulas</h2>  
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">  
          {lesson.keyFormulas.map((f, i) => (  
            <div key={i} className="glass rounded-xl p-4">  
              <div className="text-xs text-slate-400 font-sans mb-2">{f.name}</div>  
              <div className="text-paper overflow-x-auto mb-2"><MB>{f.latex}</MB></div>  
              <div className="text-xs text-slate-500 font-serif">{f.note}</div>  
            </div>  
          ))}  
        </div>  
      </section>

      <section className="mb-12 glass rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">  
        <div>  
          <h3 className="font-sans text-lg text-paper mb-1">Finished reading?</h3>  
          <p className="text-sm text-slate-400 font-serif">Mark this lesson complete to update your mastery.</p>  
        </div>  
        <button  
          onClick={markComplete}  
          disabled={isComplete}  
          className={`px-5 py-2.5 rounded-xl font-sans text-sm flex items-center gap-2 transition ${  
            isComplete ? "bg-success/20 text-success" : "bg-paper text-ink hover:scale-[1.02]"  
          }`}  
        >  
          <Check className="w-4 h-4" /> {isComplete ? "Completed" : "Mark complete"}  
        </button>  
      </section>

      <section className="mb-8">  
        <div className="flex items-center justify-between mb-5">  
          <h2 className="font-sans text-2xl font-semibold text-paper">Quick practice</h2>  
          <Link href={`/practice?topic=${lesson.slug}`} className="text-sm font-sans text-transform inline-flex items-center gap-1">  
            Full practice <ArrowRight className="w-4 h-4" />  
          </Link>  
        </div>  
        <div className="grid md:grid-cols-2 gap-4">  
          {practiceQuestions.map(q => <PracticeQuestion key={q.id} question={q} />)}  
        </div>  
      </section>

      <div className="flex justify-between pt-6 border-t border-white/5">  
        <Link href="/lessons" className="text-sm font-sans text-slate-400 hover:text-paper inline-flex items-center gap-1">  
          <ArrowLeft className="w-4 h-4" /> All lessons  
        </Link>  
        <Link href="/practice" className="text-sm font-sans text-transform inline-flex items-center gap-1">  
          Practice all topics <ArrowRight className="w-4 h-4" />  
        </Link>  
      </div>  
    </div>  
  );  
}

