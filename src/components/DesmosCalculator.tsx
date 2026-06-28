"use client";
import { useEffect, useRef } from "react";
import { loadDesmos } from "@/lib/desmos";
import type { DesmosState } from "@/types";

interface Props {
  state: DesmosState;
  height?: number;
  className?: string;
}

export default function DesmosCalculator({ state, height = 480, className = "" }: Props) {
  const graphRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const calcRef = useRef<any>(null);

  useEffect(() => {
    let mounted = true;
    let observer: ResizeObserver | null = null;

    loadDesmos().then((Desmos) => {
      if (!mounted || !graphRef.current) return;
      
      const calc = Desmos.GraphingCalculator(graphRef.current, {
        keypad: false,
        expressions: true, 
        settingsMenu: false,
        zoomButtons: true,
        expressionsTopbar: false, 
        pointsOfInterest: true,
        trace: true,
        border: false,
        backgroundColor: "#FFFFFF",
      });
      calcRef.current = calc;

      calc.updateSettings({
        graphPaperColor: "#FFFFFF", 
        axisColor: "#94A3B8",       
        gridColor: "#E2E8F0",       
        textColor: "#0B1220",       
      });

      if (state.bounds) {
        calc.setMathBounds(state.bounds);
      }

      state.expressions.forEach((e, i) => {
        try {
          const exp = calc.setExpression({
            id: `exp-${i}`,
            latex: e.latex,
            color: e.color,
            hidden: e.hidden,
          });
          if (e.slider) {
            exp.setSliderBounds({
              min: e.slider.min,
              max: e.slider.max,
              step: e.slider.step,
            });
          }
        } catch (err) {
          // skip malformed
        }
      });

      if (wrapperRef.current) {
        observer = new ResizeObserver(() => {
          if (calcRef.current) {
            calcRef.current.resize();
          }
        });
        observer.observe(wrapperRef.current);
      }

    }).catch(() => {
      if (graphRef.current) {
        graphRef.current.innerHTML = `<div style="display:flex;height:100%;align-items:center;justify-content:center;color:#94A3B8;font-family:sans-serif;font-size:14px;">Graph unavailable — check your API key</div>`;
      }
    });

    return () => {
      mounted = false;
      if (observer) observer.disconnect();
      if (calcRef.current) {
        try { calcRef.current.destroy(); } catch {}
        calcRef.current = null;
      }
    };
  }, [state]);

  return (
    <div 
      ref={wrapperRef} 
      className={`flex flex-col rounded-2xl overflow-hidden border border-white/10 shadow-xl shadow-black/40 relative ${className}`}
      style={{ height: "100%", width: "100%" }}
    >
      <div className="bg-white/5 px-4 py-2 border-b border-white/5 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-success"></span>
          </span>
          <span className="font-sans text-xs text-slate-300 uppercase tracking-wider">Interactive Lab</span>
        </div>
      </div>
      
      <div
        ref={graphRef}
        style={{ flex: 1, width: "100%" }}
      />
    </div>
  );
}
