"use client";  
export default function GraphPaper({ className = "" }: { className?: string }) {  
  return (  
    <div className={`pointer-events-none absolute inset-0 bg-graph-animated opacity-40 ${className}`} />  
  );  
}

