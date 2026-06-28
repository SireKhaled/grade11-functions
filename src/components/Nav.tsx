"use client";  
import Link from "next/link";  
import { usePathname } from "next/navigation";  
import { useState, useEffect } from "react";  
import { motion, AnimatePresence } from "framer-motion";  
import { Menu, X, Sigma } from "lucide-react";

const links = [  
  { href: "/", label: "Home" },  
  { href: "/lessons", label: "Lessons" },  
  { href: "/practice", label: "Practice" },  
  { href: "/formulas", label: "Formulas" },  
  { href: "/flashcards", label: "Flashcards" },  
  { href: "/exam", label: "Exam" },  
  { href: "/dashboard", label: "Dashboard" },  
];

export default function Nav() {  
  const path = usePathname();  
  const [open, setOpen] = useState(false);  
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {  
    const onScroll = () => setScrolled(window.scrollY > 20);  
    window.addEventListener("scroll", onScroll);  
    return () => window.removeEventListener("scroll", onScroll);  
  }, []);

  return (  
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "glass border-b border-white/5" : "bg-transparent"}`}>  
      <nav className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between">  
        <Link href="/" className="flex items-center gap-2 group">  
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-transform to-quadratic flex items-center justify-center">  
            <Sigma className="w-5 h-5 text-paper" />  
          </div>  
          <span className="font-sans font-semibold text-paper tracking-tight">Functions<span className="text-transform">.11</span></span>  
        </Link>

        <div className="hidden md:flex items-center gap-1">  
          {links.map(l => (  
            <Link  
              key={l.href}  
              href={l.href}  
              className={`relative px-3.5 py-2 text-sm font-sans rounded-md transition-colors ${path === l.href ? "text-paper" : "text-slate-400 hover:text-paper"}`}  
            >  
              {l.label}  
              {path === l.href && (  
                <motion.div layoutId="nav-underline" className="absolute inset-x-2 -bottom-px h-px bg-gradient-to-r from-transparent via-transform to-transparent" />  
              )}  
            </Link>  
          ))}  
        </div>

        <button className="md:hidden text-paper" onClick={() => setOpen(!open)} aria-label="menu">  
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}  
        </button>  
      </nav>

      <AnimatePresence>  
        {open && (  
          <motion.div  
            initial={{ height: 0, opacity: 0 }}  
            animate={{ height: "auto", opacity: 1 }}  
            exit={{ height: 0, opacity: 0 }}  
            className="md:hidden glass overflow-hidden border-t border-white/5"  
          >  
            <div className="px-5 py-3 flex flex-col">  
              {links.map(l => (  
                <Link key={l.href} href={l.href} onClick={() => setOpen(false)}  
                  className={`py-2.5 text-sm font-sans ${path === l.href ? "text-transform" : "text-slate-300"}`}>  
                  {l.label}  
                </Link>  
              ))}  
            </div>  
          </motion.div>  
        )}  
      </AnimatePresence>  
    </header>  
  );  
}

