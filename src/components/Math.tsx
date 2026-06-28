"use client";  
import { InlineMath, BlockMath } from "react-katex";

export function M({ children }: { children: string }) {  
  return <InlineMath math={children} />;  
}

export function MB({ children }: { children: string }) {  
  return <BlockMath math={children} />;  
}

export function RichText({ text, className = "" }: { text: string; className?: string }) {  
  const parts = text.split(/(\$[^$]+\$)/g);  
  return (  
    <span className={className}>  
      {parts.map((p, i) => {  
        if (p.startsWith("$") && p.endsWith("$")) {  
          return <InlineMath key={i} math={p.slice(1, -1)} />;  
        }  
        return <span key={i}>{p}</span>;  
      })}  
    </span>  
  );  
}

