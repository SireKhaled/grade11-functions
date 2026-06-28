"use client";
import Link from "next/link";
  
import { LESSONS } from "@/lib/lessons";  
import { ArrowRight } from "lucide-react";  
import { loadProgress, computeMastery } from "@/lib/storage";

const accentColors: Record<string, string> = {  
  transform: "from-transform to-blue-400",  
  quadratic: "from-quadratic to-purple-400",  
  exponential: "from-exponential to-emerald-400",  
  rational: "from-rational to-amber-400",  
  absolute: "from-absolute to-pink-400",  
  inverse: "from-inverse to-teal-400",  
  piecewise: "from-piecewise to-yellow-400",  
  operations: "from-operations to-violet-400",  
};

export default function LessonsPage() {  
  const progress = loadProgress();  
  const mastery = computeMastery(progress);

  return (  
    <div className="max-w-6xl mx-auto px-6 py-16">  
      <header className="mb-12">  
        <span className="text-xs uppercase tracking-widest text-transform font-sans">Lessons</span>  
        <h1 className="font-sans text-5xl font-semibold mt-3 mb-3">The full Grade 11 curriculum.</h1>  
        <p className="text-slate-400 font-serif text-lg max-w-2xl">  
          Nine modules. Each opens with a live Desmos graph you can manipulate, then layers in the algebra.  
        </p>  
      </header>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">  
        {LESSONS.map((lesson, i) => {  
          const m = mastery[lesson.slug] || 0;  
          return (  
            <Link  
              key={lesson.slug}  
              href={`/lessons/${lesson.slug}`}  
              className="group glass rounded-2xl p-6 hover:bg-white/5 transition-all hover:-translate-y-1 relative overflow-hidden"  
            >  
              <div className="flex items-center justify-between mb-5">  
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${accentColors[lesson.accent]} flex items-center justify-center font-sans font-bold text-paper text-lg`}>  
                  {lesson.icon}  
                </div>  
                <div className="text-right">  
                  <div className="text-[10px] uppercase tracking-wider text-slate-500 font-sans">Mastery</div>  
                  <div className="font-mono text-paper text-sm">{m}%</div>  
                </div>  
              </div>  
              <h3 className="font-sans text-lg font-medium text-paper mb-2 group-hover:text-transform transition-colors">{lesson.title}</h3>  
              <p className="text-sm text-slate-400 font-serif leading-relaxed mb-4">{lesson.tagline}</p>

              <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden mb-4">  
                <div className={`h-full bg-gradient-to-r ${accentColors[lesson.accent]}`} style={{ width: `${m}%` }} />  
              </div>

              <div className="inline-flex items-center gap-1 text-xs font-sans text-slate-500 group-hover:text-transform transition-colors">  
                Open lesson <ArrowRight className="w-3 h-3" />  
              </div>  
            </Link>  
          );  
        })}  
      </div>  
    </div>  
  );  
}

