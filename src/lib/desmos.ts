const DESMOS_API_KEY =  
  process.env.NEXT_PUBLIC_DESMOS_API_KEY || "dcb31709b452b1cf9dc26972add0fda6";

const DESMOS_SRC = `https://www.desmos.com/api/v1.10/calculator.js?apiKey=${DESMOS_API_KEY}`;

let loadPromise: Promise<typeof window.Desmos> | null = null;

export function loadDesmos(): Promise<typeof window.Desmos> {  
  if (typeof window === "undefined") return Promise.reject("ssr");  
  if (window.Desmos) return Promise.resolve(window.Desmos);  
  if (loadPromise) return loadPromise;

  loadPromise = new Promise((resolve, reject) => {  
    const existing = document.querySelector<HTMLScriptElement>(`script[src^="https://www.desmos.com/api"]`);  
    if (existing) {  
      existing.addEventListener("load", () => window.Desmos ? resolve(window.Desmos) : reject("failed"));  
      return;  
    }  
    const s = document.createElement("script");  
    s.src = DESMOS_SRC;  
    s.async = true;  
    s.onload = () => (window.Desmos ? resolve(window.Desmos) : reject("failed"));  
    s.onerror = () => reject("script error");  
    document.head.appendChild(s);  
  });  
  return loadPromise;  
}

export const DESMOS_API_KEY_EXPORTED = DESMOS_API_KEY;

