"use client";  
import { useState } from "react";  
import { motion, AnimatePresence } from "framer-motion";  
import type { Formula } from "@/types";  
import { MB } from "./Math";

export default function FormulaCard({ formula }: { formula: Formula }) {  
  const [hovered, setHovered] = useState<string | null>(null);

  return (  
    <motion.div  
      whileHover={{ y: -2 }}  
      className="glass rounded-2xl p-5 space-y-3"  
    >  
      <div className="flex items-start justify-between gap-2">  
        <h3 className="font-sans font-medium text-paper">{formula.name}</h3>  
        <span className="text-[10px] uppercase tracking-wider text-slate-500 font-sans">{formula.category.replace(/-/g, " ")}</span>  
      </div>

      <div className="bg-navy-900/60 rounded-lg px-4 py-3 overflow-x-auto">  
        <MB>{formula.latex}</MB>  
      </div>

      <p className="text-sm text-slate-300 font-serif leading-relaxed">{formula.description}</p>

      {formula.variables.length > 0 && (  
        <div className="flex flex-wrap gap-1.5 pt-1">  
          {formula.variables.map(v => (  
            <div  
              key={v.symbol}  
              className="relative"  
              onMouseEnter={() => setHovered(v.symbol)}  
              onMouseLeave={() => setHovered(null)}  
            >  
              <button className="px-2 py-1 rounded-md bg-white/5 hover:bg-transform/15 text-paper font-mono text-xs transition-colors border border-white/5">  
                {v.symbol}  
              </button>  
              <AnimatePresence>  
                {hovered === v.symbol && (  
                  <motion.div  
                    initial={{ opacity: 0, y: 4 }}  
                    animate={{ opacity: 1, y: 0 }}  
                    exit={{ opacity: 0, y: 4 }}  
                    className="absolute z-20 top-full mt-1 left-0 w-56 glass rounded-lg p-3 text-left"  
                  >  
                    <div className="font-mono text-transform text-xs mb-1">{v.symbol}</div>  
                    <div className="text-xs text-slate-200">{v.meaning}</div>  
                    {v.unit && <div className="text-[10px] text-slate-500 mt-1 font-sans uppercase tracking-wider">Unit: {v.unit}</div>}  
                  </motion.div>  
                )}  
              </AnimatePresence>  
            </div>  
          ))}  
        </div>  
      )}  
    </motion.div>  
  );  
}

