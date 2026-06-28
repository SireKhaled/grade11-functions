"use client";  
import { useState, useMemo } from "react";  
import { FORMULAS } from "@/lib/formulas";  
import { LESSONS } from "@/lib/lessons";  
import FormulaCard from "@/components/FormulaCard";  
import { Search } from "lucide-react";

export default function FormulasPage() {  
  const [query, setQuery] = useState("");  
  const [category, setCategory] = useState<string>("all");

  const filtered = useMemo(() => {  
    return FORMULAS.filter(f => {  
      const matchesCat = category === "all" || f.category === category;  
      const q = query.toLowerCase();  
      const matchesQuery = !q || f.name.toLowerCase().includes(q) || f.description.toLowerCase().includes(q) || f.variables.some(v => v.meaning.toLowerCase().includes(q) || v.symbol.toLowerCase().includes(q));  
      return matchesCat && matchesQuery;  
    });  
  }, [query, category]);

  return (  
    <div className="max-w-6xl mx-auto px-6 py-12">  
      <header className="mb-10">  
        <span className="text-xs uppercase tracking-widest text-quadratic font-sans">Formula Explorer</span>  
        <h1 className="font-sans text-5xl font-semibold mt-3 mb-3">Every formula. Hover every variable.</h1>  
        <p className="text-slate-400 font-serif text-lg">Search the entire sheet. Hover any variable for its meaning, role, and units.</p>  
      </header>

      <div className="glass rounded-2xl p-5 mb-8 space-y-4">  
        <div className="relative">  
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />  
          <input  
            type="text"  
            value={query}  
            onChange={(e) => setQuery(e.target.value)}  
            placeholder="Search formulas, variables, meanings…"  
            className="w-full bg-navy-900/60 border border-white/10 rounded-lg pl-10 pr-4 py-2.5 text-paper font-sans outline-none focus:border-transform transition"  
          />  
        </div>  
        <div className="flex flex-wrap gap-2">  
          <button onClick={() => setCategory("all")} className={`px-3 py-1.5 rounded-lg text-xs font-sans transition ${category === "all" ? "bg-paper text-ink" : "bg-white/5 text-slate-300 hover:bg-white/10"}`}>All</button>  
          {LESSONS.map(l => (  
            <button key={l.slug} onClick={() => setCategory(l.slug)} className={`px-3 py-1.5 rounded-lg text-xs font-sans transition capitalize ${category === l.slug ? "bg-paper text-ink" : "bg-white/5 text-slate-300 hover:bg-white/10"}`}>  
              {l.title}  
            </button>  
          ))}  
        </div>  
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">  
        {filtered.map(f => <FormulaCard key={f.id} formula={f} />)}  
      </div>

      {filtered.length === 0 && (  
        <div className="glass rounded-2xl p-12 text-center text-slate-400 font-serif">No formulas match your search.</div>  
      )}  
    </div>  
  );  
}

