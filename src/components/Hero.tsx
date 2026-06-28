"use client";  
import { useEffect, useRef, useState } from "react";  
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";  
import Link from "next/link";  
import { ArrowRight, Sparkles } from "lucide-react";

export default function Hero() {  
  const containerRef = useRef<HTMLDivElement>(null);  
  const [t, setT] = useState(0);  
  const mx = useMotionValue(0);  
  const my = useMotionValue(0);  
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [4, -4]), { stiffness: 80, damping: 20 });  
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-4, 4]), { stiffness: 80, damping: 20 });

  useEffect(() => {  
    let raf = 0;  
    const start = performance.now();  
    const loop = () => {  
      setT((performance.now() - start) / 1000);  
      raf = requestAnimationFrame(loop);  
    };  
    raf = requestAnimationFrame(loop);  
    return () => cancelAnimationFrame(raf);  
  }, []);

  useEffect(() => {  
    const onMove = (e: MouseEvent) => {  
      const rect = containerRef.current?.getBoundingClientRect();  
      if (!rect) return;  
      mx.set((e.clientX - rect.left) / rect.width - 0.5);  
      my.set((e.clientY - rect.top) / rect.height - 0.5);  
    };  
    window.addEventListener("mousemove", onMove);  
    return () => window.removeEventListener("mousemove", onMove);  
  }, [mx, my]);

  const width = 1000;  
  const height = 360;  
  const amplitude = 70;  
  const centerY = height / 2;  
  const points = 200;  
  const pathD = Array.from({ length: points + 1 }, (_, i) => {  
    const x = (i / points) * width;  
    const y = centerY + amplitude * Math.sin((x / width) * Math.PI * 4 - t * 0.8);  
    return `${i === 0 ? "M" : "L"}${x.toFixed(2)},${y.toFixed(2)}`;  
  }).join(" ");

  const pointX = width * 0.5;  
  const pointY = centerY + amplitude * Math.sin((pointX / width) * Math.PI * 4 - t * 0.8);

  return (  
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-graph-paper">  
      <div className="absolute inset-0 bg-graph-animated opacity-50" />  
      <motion.div  
        className="absolute inset-0 opacity-30"  
        style={{  
          backgroundImage: "radial-gradient(circle at 30% 40%, rgba(59,130,246,0.25), transparent 50%), radial-gradient(circle at 70% 60%, rgba(168,85,247,0.2), transparent 50%)",  
          rotateX, rotateY,  
          transformPerspective: 1000,  
        }}  
      />

      <motion.div  
        style={{ rotateX, rotateY, transformPerspective: 1200 }}  
        className="relative z-10 max-w-6xl w-full mx-auto px-6 grid lg:grid-cols-2 gap-10 items-center"  
      >  
        <div className="space-y-7 fade-up">  
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs font-sans text-slate-300">  
            <Sparkles className="w-3.5 h-3.5 text-transform" />  
            Grade 11 Functions · Interactive Edition  
          </div>  
          <h1 className="font-sans text-6xl md:text-7xl font-semibold tracking-tight leading-[0.95]">  
            Master Functions<br />  
            <span className="bg-gradient-to-r from-transform via-quadratic to-exponential bg-clip-text text-transparent">Visually.</span>  
          </h1>  
          <p className="text-xl text-slate-300 font-serif leading-relaxed max-w-lg">  
            Understand every concept through interaction. See it. Move it. Discover the rules yourself — then prove them algebraically.  
          </p>  
          <div className="flex flex-wrap gap-3 pt-2">  
            <Link href="/lessons" className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-paper text-ink font-sans font-medium hover:scale-[1.02] transition-transform">  
              Start learning  
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />  
            </Link>  
            <Link href="/exam" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass text-paper font-sans hover:bg-white/10 transition">  
              Try exam mode  
            </Link>  
          </div>  
          <div className="flex gap-8 pt-4 text-xs font-sans text-slate-500">  
            <div><span className="text-paper font-semibold text-lg block">9</span> Lessons</div>  
            <div><span className="text-paper font-semibold text-lg block">54+</span> Practice Qs</div>  
            <div><span className="text-paper font-semibold text-lg block">∞</span> Interactive graphs</div>  
          </div>  
        </div>

        <div className="relative">  
          <div className="glass rounded-3xl p-6 glow-blue">  
            <div className="flex items-center justify-between mb-4">  
              <div className="flex items-center gap-2">  
                <span className="w-2.5 h-2.5 rounded-full bg-error/80" />  
                <span className="w-2.5 h-2.5 rounded-full bg-rational/80" />  
                <span className="w-2.5 h-2.5 rounded-full bg-success/80" />  
              </div>  
              <span className="font-mono text-xs text-slate-400">y = sin(x)</span>  
            </div>  
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">  
              {Array.from({ length: 11 }).map((_, i) => (  
                <line key={`v${i}`} x1={i * width/10} y1={0} x2={i * width/10} y2={height} stroke="rgba(148,163,184,0.08)" strokeWidth="1" />  
              ))}  
              {Array.from({ length: 5 }).map((_, i) => (  
                <line key={`h${i}`} x1={0} y1={i * height/4} x2={width} y2={i * height/4} stroke="rgba(148,163,184,0.08)" strokeWidth="1" />  
              ))}  
              <line x1={0} y1={centerY} x2={width} y2={centerY} stroke="rgba(148,163,184,0.3)" strokeWidth="1.5" />  
              <line x1={width/2} y1={0} x2={width/2} y2={height} stroke="rgba(148,163,184,0.3)" strokeWidth="1.5" />

              <defs>  
                <linearGradient id="curveGrad" x1="0" y1="0" x2="1" y2="0">  
                  <stop offset="0%" stopColor="#3B82F6" />  
                  <stop offset="50%" stopColor="#A855F7" />  
                  <stop offset="100%" stopColor="#22C55E" />  
                </linearGradient>  
                <filter id="glow"><feGaussianBlur stdDeviation="4" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>  
              </defs>

              <motion.path  
                d={pathD}  
                fill="none"  
                stroke="url(#curveGrad)"  
                strokeWidth="3"  
                strokeLinecap="round"  
                filter="url(#glow)"  
              />

              <line  
                x1={pointX} y1={0} x2={pointX} y2={height}  
                stroke="rgba(239,68,68,0.4)" strokeWidth="1" strokeDasharray="4 4"  
              />  
              <line  
                x1={0} y1={pointY} x2={width} y2={pointY}  
                stroke="rgba(239,68,68,0.4)" strokeWidth="1" strokeDasharray="4 4"  
              />

              <circle cx={pointX} cy={pointY} r="14" fill="rgba(59,130,246,0.2)">  
                <animate attributeName="r" values="14;20;14" dur="2s" repeatCount="indefinite" />  
              </circle>  
              <circle cx={pointX} cy={pointY} r="6" fill="#F8FAFC" stroke="#3B82F6" strokeWidth="2" />

              <text x={pointX + 14} y={pointY - 12} fill="#94A3B8" fontSize="12" fontFamily="monospace">  
                ({(pointX/100).toFixed(1)}, {Math.sin((pointX/width) * Math.PI * 4 - t * 0.8).toFixed(2)})  
              </text>  
            </svg>  
          </div>

          <motion.div  
            initial={{ opacity: 0, y: 10 }}  
            animate={{ opacity: 1, y: 0 }}  
            transition={{ delay: 0.6 }}  
            className="absolute -bottom-3 -right-3 glass rounded-xl px-3 py-2 text-xs font-mono text-slate-300"  
          >  
            <span className="text-success">●</span> Live · interactive  
          </motion.div>  
        </div>  
      </motion.div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-slate-500 text-xs font-sans animate-bounce">  
        Scroll to explore  
      </div>  
    </section>  
  );  
}

