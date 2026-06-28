import Link from "next/link";  
import Hero from "@/components/Hero";  
import { LESSONS } from "@/lib/lessons";  
import { ArrowRight, FunctionSquare, Sliders, Brain, Trophy, Layers } from "lucide-react";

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

export default function Home() {  
  return (  
    <>  
      <Hero />

      <section className="relative py-24 px-6">  
        <div className="max-w-6xl mx-auto">  
          <div className="text-center mb-16">  
            <span className="text-xs uppercase tracking-widest text-transform font-sans">Why this platform</span>  
            <h2 className="font-sans text-4xl md:text-5xl font-semibold mt-3 mb-4">Rigorous. Beautiful. Interactive.</h2>  
            <p className="text-slate-400 font-serif text-lg max-w-2xl mx-auto">  
              Every concept arrives visually first, then algebraically. You discover the rules — the math just confirms what you already saw.  
            </p>  
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">  
            {[  
              { icon: FunctionSquare, title: "Live graphs", desc: "Desmos embedded in every lesson. Drag, slide, transform — watch math respond." },  
              { icon: Sliders, title: "Discovery-first", desc: "Sliders for every parameter. Build intuition before formulas." },  
              { icon: Brain, title: "Worked solutions", desc: "Step-by-step breakdowns on every practice question. Hints on demand." },  
              { icon: Trophy, title: "Exam-ready", desc: "Timed exam mode with auto-grading and per-topic analytics." },  
            ].map((f, i) => (  
              <div key={i} className="glass rounded-2xl p-6 hover:bg-white/5 transition-colors">  
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-transform/20 to-quadratic/20 flex items-center justify-center mb-4">  
                  <f.icon className="w-5 h-5 text-transform" />  
                </div>  
                <h3 className="font-sans font-medium text-paper mb-2">{f.title}</h3>  
                <p className="text-sm text-slate-400 font-serif leading-relaxed">{f.desc}</p>  
              </div>  
            ))}  
          </div>  
        </div>  
      </section>

      <section className="relative py-24 px-6 border-t border-white/5">  
        <div className="max-w-6xl mx-auto">  
          <div className="flex items-end justify-between mb-12">  
            <div>  
              <span className="text-xs uppercase tracking-widest text-quadratic font-sans">Curriculum</span>  
              <h2 className="font-sans text-4xl md:text-5xl font-semibold mt-3">Nine modules. One beautiful progression.</h2>  
            </div>  
            <Link href="/lessons" className="hidden md:inline-flex items-center gap-1 text-sm font-sans text-transform hover:gap-2 transition-all">  
              All lessons <ArrowRight className="w-4 h-4" />  
            </Link>  
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">  
            {LESSONS.map((lesson, i) => (  
              <Link  
                key={lesson.slug}  
                href={`/lessons/${lesson.slug}`}  
                className="group glass rounded-2xl p-6 hover:bg-white/5 transition-all hover:-translate-y-1"  
              >  
                <div className="flex items-center justify-between mb-5">  
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${accentColors[lesson.accent]} flex items-center justify-center font-sans font-bold text-paper text-lg`}>  
                    {lesson.icon}  
                  </div>  
                  <span className="text-[10px] uppercase tracking-wider text-slate-500 font-sans">{String(i+1).padStart(2, "0")}</span>  
                </div>  
                <h3 className="font-sans text-lg font-medium text-paper mb-2 group-hover:text-transform transition-colors">{lesson.title}</h3>  
                <p className="text-sm text-slate-400 font-serif leading-relaxed">{lesson.tagline}</p>  
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-sans text-slate-500 group-hover:text-transform transition-colors">  
                  Start module <ArrowRight className="w-3 h-3" />  
                </div>  
              </Link>  
            ))}  
          </div>  
        </div>  
      </section>

      <section className="relative py-24 px-6 border-t border-white/5">  
        <div className="max-w-4xl mx-auto text-center">  
          <Layers className="w-10 h-10 text-transform mx-auto mb-6" />  
          <h2 className="font-sans text-4xl md:text-5xl font-semibold mb-4">Ready when you are.</h2>  
          <p className="text-slate-400 font-serif text-lg mb-8 max-w-xl mx-auto">  
            Track your mastery across every topic. Persist your progress locally. Come back anytime.  
          </p>  
          <div className="flex flex-wrap justify-center gap-3">  
            <Link href="/dashboard" className="px-6 py-3 rounded-xl bg-paper text-ink font-sans font-medium hover:scale-[1.02] transition-transform">  
              View dashboard  
            </Link>  
            <Link href="/flashcards" className="px-6 py-3 rounded-xl glass text-paper font-sans hover:bg-white/10 transition">  
              Review flashcards  
            </Link>  
          </div>  
        </div>  
      </section>  
    </>  
  );  
}

