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
  const ref = useRef<HTMLDivElement>(null);  
  const calcRef = useRef<any>(null);

  useEffect(() => {  
    let mounted = true;  
    loadDesmos().then((Desmos) => {  
      if (!mounted || !ref.current) return;  
      const calc = Desmos.GraphingCalculator(ref.current, {  
        keypad: false,  
        expressions: false,  
        settingsMenu: false,  
        zoomButtons: false,  
        expressionsTopbar: false,  
        pointsOfInterest: true,  
        trace: true,  
        border: false,  
        backgroundColor: "#0B1220",  
      });  
      calcRef.current = calc;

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
    }).catch(() => {  
      if (ref.current) {  
        ref.current.innerHTML = `<div style="display:flex;height:100%;align-items:center;justify-content:center;color:#94A3B8;font-family:sans-serif;font-size:14px;">Graph unavailable — set NEXT_PUBLIC_DESMOS_API_KEY</div>`;  
      }  
    });

    return () => {  
      mounted = false;  
      if (calcRef.current) {  
        try { calcRef.current.destroy(); } catch {}  
        calcRef.current = null;  
      }  
    };  
  }, [state]);

  return (  
    <div  
      ref={ref}  
      style={{ height, width: "100%" }}  
      className={`rounded-2xl overflow-hidden border border-white/10 ${className}`}  
    />  
  );  
}

