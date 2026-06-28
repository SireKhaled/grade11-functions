import type { Flashcard } from "@/types";

export const FLASHCARDS: Flashcard[] = [  
  { id: "fc1", topic: "function-basics", front: "What makes a relation a function?", back: "Each input maps to exactly one output. Passes the vertical line test." },  
  { id: "fc2", topic: "function-basics", front: "Define the domain of f.", back: "The set of all x-values for which f(x) is defined." },  
  { id: "fc3", topic: "function-basics", front: "Define the range of f.", back: "The set of all output values f actually produces." },  
  { id: "fc4", topic: "transformations", front: "Effect of $a$ in $y = a\\,f(x)$?", back: "Vertical stretch by $|a|$; reflection in x-axis if $a<0$." },  
  { id: "fc5", topic: "transformations", front: "Effect of $h$ in $y=f(x-h)$?", back: "Horizontal shift right by $h$ units (when $h>0$)." },  
  { id: "fc6", topic: "transformations", front: "Effect of $k$ in $y=f(kx)$?", back: "Horizontal compression by $|k|$ (width inversely proportional to $k$)." },  
  { id: "fc7", topic: "quadratics", front: "Vertex of $y=a(x-h)^2+k$?", back: "$(h, k)$. Axis of symmetry: $x = h$." },  
  { id: "fc8", topic: "quadratics", front: "What does the discriminant $\\Delta = b^2-4ac$ tell you?", back: "$\\Delta>0$: two real roots. $\\Delta=0$: one repeated root. $\\Delta<0$: no real roots." },  
  { id: "fc9", topic: "quadratics", front: "Axis of symmetry from standard form?", back: "$x = -\\frac{b}{2a}$." },  
  { id: "fc10", topic: "exponentials", front: "Growth or decay: $y=(0.7)^x$?", back: "Decay — base between 0 and 1." },  
  { id: "fc11", topic: "exponentials", front: "Horizontal asymptote of $y=ab^x + c$?", back: "$y = c$." },  
  { id: "fc12", topic: "exponentials", front: "Half-life formula?", back: "$N(t) = N_0 (1/2)^{t/h}$ where h is the half-life." },  
  { id: "fc13", topic: "rationals", front: "Find vertical asymptotes of $\\frac{N(x)}{D(x)}$.", back: "Zeros of $D(x)$ that are not also zeros of $N(x)$." },  
  { id: "fc14", topic: "rationals", front: "When does a hole occur?", back: "When a factor $(x-r)$ divides both numerator and denominator — it cancels." },  
  { id: "fc15", topic: "rationals", front: "HA of $\\frac{ax+b}{cx+d}$?", back: "$y = \\frac{a}{c}$ (ratio of leading coefficients)." },  
  { id: "fc16", topic: "absolute-value", front: "Solve $|A| = d$.", back: "$A = \\pm d$, requires $d \\ge 0$." },  
  { id: "fc17", topic: "absolute-value", front: "Solve $|A| < d$.", back: "$-d < A < d$, requires $d > 0$." },  
  { id: "fc18", topic: "inverses", front: "Graphical meaning of $f^{-1}$?", back: "Reflection of $f$ across the line $y = x$." },  
  { id: "fc19", topic: "inverses", front: "When does $f^{-1}$ exist?", back: "When $f$ is one-to-one (passes horizontal line test)." },  
  { id: "fc20", topic: "inverses", front: "Identity for inverses?", back: "$f^{-1}(f(x)) = x$ and $f(f^{-1}(x)) = x$." },  
  { id: "fc21", topic: "piecewise", front: "Continuity at boundary $x=c$?", back: "$\\lim_{x\\to c^-} f = \\lim_{x\\to c^+} f = f(c)$." },  
  { id: "fc22", topic: "operations", front: "Define $(f \\circ g)(x)$.", back: "$f(g(x))$ — apply $g$ first, then $f$." },  
  { id: "fc23", topic: "operations", front: "Domain of $f \\circ g$?", back: "$\\{x \\in \\text{dom}(g) : g(x) \\in \\text{dom}(f)\\}$." },  
];

