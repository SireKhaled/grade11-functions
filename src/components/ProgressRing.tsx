"use client";  
import { motion } from "framer-motion";

interface Props {  
  value: number;  
  size?: number;  
  stroke?: number;  
  color?: string;  
  label?: string;  
}

export default function ProgressRing({ value, size = 120, stroke = 8, color = "#3B82F6", label }: Props) {  
  const radius = (size - stroke) / 2;  
  const circ = 2 * Math.PI * radius;  
  const offset = circ - (value / 100) * circ;

  return (  
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>  
      <svg width={size} height={size} className="-rotate-90">  
        <circle cx={size/2} cy={size/2} r={radius} fill="none" stroke="rgba(148,163,184,0.15)" strokeWidth={stroke} />  
        <motion.circle  
          cx={size/2} cy={size/2} r={radius} fill="none" stroke={color} strokeWidth={stroke}  
          strokeLinecap="round" strokeDasharray={circ}  
          initial={{ strokeDashoffset: circ }}  
          animate={{ strokeDashoffset: offset }}  
          transition={{ duration: 0.8, ease: "easeOut" }}  
          style={{ filter: `drop-shadow(0 0 6px ${color}80)` }}  
        />  
      </svg>  
      <div className="absolute inset-0 flex flex-col items-center justify-center">  
        <span className="font-sans text-2xl font-semibold text-paper">{Math.round(value)}%</span>  
        {label && <span className="text-[10px] uppercase tracking-wider text-slate-500 mt-0.5">{label}</span>}  
      </div>  
    </div>  
  );  
}

