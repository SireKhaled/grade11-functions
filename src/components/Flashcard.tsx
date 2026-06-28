"use client";  
import { useState, useEffect } from "react";  
import { motion, AnimatePresence } from "framer-motion";  
import { ArrowLeft, ArrowRight, RotateCw } from "lucide-react";  
import type { Flashcard as FC } from "@/types";  
import { RichText } from "./Math";

interface Props {  
  cards: FC[];  
  onReviewed?: () => void;  
}

export default function Flashcard({ cards, onReviewed }: Props) {  
  const [i, setI] = useState(0);  
  const [flipped, setFlipped] = useState(false);  
  const [direction, setDirection] = useState(0);

  const next = () => {  
    setDirection(1);  
    setFlipped(false);  
    setI((i + 1) % cards.length);  
    onReviewed?.();  
  };  
  const prev = () => {  
    setDirection(-1);  
    setFlipped(false);  
    setI((i - 1 + cards.length) % cards.length);  
  };  
  const flip = () => setFlipped(!flipped);

  useEffect(() => {  
    const onKey = (e: KeyboardEvent) => {  
      if (e.key === "ArrowRight") next();  
      else if (e.key === "ArrowLeft") prev();  
      else if (e.key === " " || e.key === "Enter") { e.preventDefault(); flip(); }  
    };  
    window.addEventListener("keydown", onKey);  
    return () => window.removeEventListener("keydown", onKey);  
  }, [i, flipped]);

  if (!cards.length) return null;  
  const card = cards[i];

  return (  
    <div className="space-y-6">  
      <div className="flex items-center justify-between text-xs font-sans text-slate-500">  
        <span>Card {i + 1} of {cards.length}</span>  
        <span className="capitalize">{card.topic.replace(/-/g, " ")}</span>  
      </div>

      <div className="relative h-80" style={{ perspective: "1200px" }}>  
        <AnimatePresence mode="wait" custom={direction}>  
          <motion.div  
            key={i}  
            custom={direction}
            variants={{
              initial: (d: number) => ({ rotateY: d > 0 ? 90 : -90, opacity: 0 }),
              animate: { rotateY: 0, opacity: 1 },
              exit: (d: number) => ({ rotateY: d > 0 ? -90 : 90, opacity: 0 }),
            }}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.35, ease: "easeInOut" }}
  
            onClick={flip}  
            className="absolute inset-0 cursor-pointer"  
            style={{ transformStyle: "preserve-3d" }}  
          >  
            <motion.div  
              animate={{ rotateY: flipped ? 180 : 0 }}  
              transition={{ duration: 0.5 }}  
              className="relative w-full h-full"  
              style={{ transformStyle: "preserve-3d" }}  
            >  
              <div  
                className="absolute inset-0 glass rounded-3xl p-8 flex flex-col items-center justify-center text-center"  
                style={{ backfaceVisibility: "hidden" }}  
              >  
                <span className="text-[10px] uppercase tracking-wider text-slate-500 font-sans mb-4">Question</span>  
                <p className="text-2xl font-serif text-paper leading-relaxed">  
                  <RichText text={card.front} />  
                </p>  
                <span className="absolute bottom-4 text-[10px] text-slate-600 font-sans">Space to flip · ← → to navigate</span>  
              </div>  
              <div  
                className="absolute inset-0 glass rounded-3xl p-8 flex flex-col items-center justify-center text-center border-transform/30"  
                style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}  
              >  
                <span className="text-[10px] uppercase tracking-wider text-transform font-sans mb-4">Answer</span>  
                <p className="text-xl font-serif text-paper leading-relaxed">  
                  <RichText text={card.back} />  
                </p>  
              </div>  
            </motion.div>  
          </motion.div>  
        </AnimatePresence>  
      </div>

      <div className="flex items-center justify-center gap-3">  
        <button onClick={prev} className="p-3 rounded-full glass hover:bg-white/10 transition" aria-label="previous">  
          <ArrowLeft className="w-5 h-5 text-paper" />  
        </button>  
        <button onClick={flip} className="px-5 py-3 rounded-full glass hover:bg-white/10 transition flex items-center gap-2 text-paper font-sans text-sm">  
          <RotateCw className="w-4 h-4" /> Flip  
        </button>  
        <button onClick={next} className="p-3 rounded-full glass hover:bg-white/10 transition" aria-label="next">  
          <ArrowRight className="w-5 h-5 text-paper" />  
        </button>  
      </div>  
    </div>  
  );  
}

