"use client";  
import { motion } from "framer-motion";

interface Props {  
  label: string;  
  value: number;  
  min: number;  
  max: number;  
  step?: number;  
  onChange: (v: number) => void;  
  color?: string;  
}

export default function Slider({ label, value, min, max, step = 0.1, onChange, color = "#3B82F6" }: Props) {  
  return (  
    <div className="space-y-1.5">  
      <div className="flex items-center justify-between text-xs">  
        <span className="font-sans text-slate-400">{label}</span>  
        <motion.span  
          key={value.toFixed(1)}  
          initial={{ scale: 1.1, color }}  
          animate={{ scale: 1, color: "#F8FAFC" }}  
          transition={{ duration: 0.2 }}  
          className="font-mono text-paper"  
        >  
          {value.toFixed(1)}  
        </motion.span>  
      </div>  
      <input  
        type="range"  
        min={min}  
        max={max}  
        step={step}  
        value={value}  
        onChange={(e) => onChange(parseFloat(e.target.value))}  
        style={{ accentColor: color }}  
      />  
    </div>  
  );  
}

