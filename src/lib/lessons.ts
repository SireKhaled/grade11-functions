import type { Lesson } from "@/types";

export const LESSONS: Lesson[] = [  
  {  
    slug: "function-basics",  
    title: "Function Basics",  
    tagline: "Relations, domain, range, and notation — the foundation.",  
    accent: "transform",  
    icon: "ƒ",  
    desmos: {  
      bounds: { left: -6, right: 6, bottom: -6, top: 6 },  
      expressions: [  
        { latex: "f(x) = x^2 - 2", color: "#3B82F6" },  
        { latex: "(a, f(a))", color: "#EF4444", slider: { min: "-3", max: "3", step: "0.1" } },  
        { latex: "x = a", color: "#94A3B8", hidden: false },  
      ],  
    },  
    concepts: [  
      {  
        heading: "Relation vs. Function",  
        visual: "Every input on the x-axis shoots one arrow upward. If two arrows ever land on the same x but different y, it's just a relation — not a function.",  
        algebraic: "A function is a relation where each input $x$ maps to exactly one output $f(x)$. The vertical line test catches violations visually.",  
        formula: "f: X \\to Y",  
        notes: ["Passes vertical line test → function", "f(x) reads 'f of x', not 'f times x'"],  
      },  
      {  
        heading: "Domain",  
        visual: "Sweep a vertical line across the grid. The x-values where the graph exists form the domain.",  
        algebraic: "$\\text{dom}(f) = \\{x \\in \\mathbb{R} : f(x) \\text{ is defined}\\}$",  
        notes: ["Watch for: division by zero, even roots of negatives, logs of non-positives"],  
      },  
      {  
        heading: "Range",  
        visual: "Sweep a horizontal line. The y-values the graph reaches form the range.",  
        algebraic: "$\\text{ran}(f) = \\{f(x) : x \\in \\text{dom}(f)\\}$",  
      },  
      {  
        heading: "Function Notation",  
        visual: "Drop the point $a$ onto the curve — the height $f(a)$ is the function's value at $a$.",  
        algebraic: "If $f(x)=x^2-2$, then $f(3) = 3^2-2 = 7$.",  
        formula: "f(x) = x^2 - 2 \\implies f(a) = a^2 - 2",  
      },  
    ],  
    keyFormulas: [  
      { name: "Function notation", latex: "f(x)", note: "Output of f at input x" },  
      { name: "Domain", latex: "\\text{dom}(f) = \\{x : f(x)\\text{ defined}\\}", note: "Allowed inputs" },  
      { name: "Range", latex: "\\text{ran}(f) = \\{f(x) : x \\in \\text{dom}(f)\\}", note: "Achievable outputs" },  
    ],  
  },  
  {  
    slug: "transformations",  
    title: "Transformations",  
    tagline: "Stretch, reflect, translate — every shape from one parent.",  
    accent: "quadratic",  
    icon: "⇄",  
    desmos: {  
      bounds: { left: -8, right: 8, bottom: -6, top: 8 },  
      expressions: [  
        { latex: "f(x) = x^2", color: "#64748B", hidden: false },  
        { latex: "a \\cdot f(k(x-h)) + v", color: "#A855F7", slider: { min: "-3", max: "3", step: "0.1" } },  
        { latex: "a = 1", color: "#A855F7", slider: { min: "-3", max: "3", step: "0.1" } },  
        { latex: "k = 1", color: "#A855F7", slider: { min: "-3", max: "3", step: "0.1" } },  
        { latex: "h = 0", color: "#A855F7", slider: { min: "-5", max: "5", step: "0.1" } },  
        { latex: "v = 0", color: "#A855F7", slider: { min: "-5", max: "5", step: "0.1" } },  
      ],  
    },  
    concepts: [  
      {  
        heading: "Parent Function",  
        visual: "The simplest member of a family. Everything else is a reshaped version of it.",  
        algebraic: "Start with $f(x)$. All transformations are applied to this base.",  
      },  
      {  
        heading: "Vertical Stretch: a·f(x)",  
        visual: "Pull the graph taller (|a|>1) or squash it flatter (0<|a|<1). Negative a flips it across the x-axis.",  
        algebraic: "Multiplies every output by $a$. The shape stretches vertically.",  
        formula: "y = a\\cdot f(x)",  
      },  
      {  
        heading: "Horizontal Stretch: f(kx)",  
        visual: "Squeeze the graph toward the y-axis (|k|>1) or pull it wider (0<|k|<1). Negative k reflects across the y-axis.",  
        algebraic: "Replaces every $x$ with $kx$. Note: the effect on width is inverse to $k$.",  
        formula: "y = f(kx)",  
      },  
      {  
        heading: "Translations: f(x-h)+v",  
        visual: "h shifts right (when positive), v shifts up. Both move the whole graph without distortion.",  
        algebraic: "Subtract $h$ inside the function (right shift), add $v$ outside (up shift).",  
        formula: "y = f(x-h) + v",  
        notes: ["Minus inside = right", "Plus outside = up"],  
      },  
    ],  
    keyFormulas: [  
      { name: "General transformation", latex: "y = a\\,f\\big(k(x-h)\\big) + v", note: "All four transformations at once" },  
      { name: "Reflection in x-axis", latex: "y = -f(x)", note: "a = -1" },  
      { name: "Reflection in y-axis", latex: "y = f(-x)", note: "k = -1" },  
    ],  
  },  
  {  
    slug: "quadratics",  
    title: "Quadratic Functions",  
    tagline: "Three forms, one parabola — vertex, roots, and symmetry.",  
    accent: "quadratic",  
    icon: "⋃",  
    desmos: {  
      bounds: { left: -8, right: 8, bottom: -8, top: 8 },  
      expressions: [  
        { latex: "a(x-h)^2 + k", color: "#A855F7", slider: { min: "-5", max: "5", step: "0.1" } },  
        { latex: "a = 1", color: "#A855F7", slider: { min: "-3", max: "3", step: "0.1" } },  
        { latex: "h = 0", color: "#22C55E", slider: { min: "-5", max: "5", step: "0.1" } },  
        { latex: "k = 0", color: "#22C55E", slider: { min: "-5", max: "5", step: "0.1" } },  
        { latex: "(h, k)", color: "#EF4444", hidden: false },  
        { latex: "x = h", color: "#94A3B8", hidden: false, slider: { min: "-5", max: "5", step: "0.1" } },  
      ],  
    },  
    concepts: [  
      {  
        heading: "Standard Form",  
        visual: "Coefficients stare at you directly. The y-intercept is hiding in plain sight.",  
        algebraic: "$y = ax^2 + bx + c$. Here $c$ is the y-intercept.",  
        formula: "y = ax^2 + bx + c",  
      },  
      {  
        heading: "Vertex Form",  
        visual: "The vertex $(h,k)$ sits right in the equation. Drag the red point — watch h and k update live.",  
        algebraic: "$y = a(x-h)^2 + k$. Vertex at $(h,k)$. Axis of symmetry: $x=h$.",  
        formula: "y = a(x-h)^2 + k",  
      },  
      {  
        heading: "Factored Form",  
        visual: "The roots are the equation's gifts — they appear as constants.",  
        algebraic: "$y = a(x-r_1)(x-r_2)$. Roots at $x=r_1, r_2$. Axis of symmetry: $x=\\tfrac{r_1+r_2}{2}$.",  
        formula: "y = a(x-r_1)(x-r_2)",  
      },  
      {  
        heading: "Discriminant",  
        visual: "A crystal ball under the radical — it tells you how many x-intercepts exist before you find them.",  
        algebraic: "$\\Delta = b^2 - 4ac$. Positive: two roots. Zero: one (repeated). Negative: none (real).",  
        formula: "\\Delta = b^2 - 4ac",  
      },  
    ],  
    keyFormulas: [  
      { name: "Vertex form", latex: "y = a(x-h)^2 + k", note: "Vertex (h,k)" },  
      { name: "Axis of symmetry", latex: "x = \\frac{-b}{2a}", note: "From standard form" },  
      { name: "Quadratic formula", latex: "x = \\frac{-b \\pm \\sqrt{b^2-4ac}}{2a}", note: "Roots from standard form" },  
      { name: "Discriminant", latex: "\\Delta = b^2 - 4ac", note: "Predicts root count" },  
    ],  
  },  
  {  
    slug: "exponentials",  
    title: "Exponential Functions",  
    tagline: "Growth, decay, and the power of constant ratios.",  
    accent: "exponential",  
    icon: "eˣ",  
    desmos: {  
      bounds: { left: -5, right: 5, bottom: -2, top: 10 },  
      expressions: [  
        { latex: "P_0 \\cdot b^{kx} + c", color: "#22C55E", slider: { min: "-3", max: "3", step: "0.1" } },  
        { latex: "P_0 = 1", color: "#22C55E", slider: { min: "-3", max: "3", step: "0.1" } },  
        { latex: "b = 2", color: "#22C55E", slider: { min: "0.1", max: "5", step: "0.1" } },  
        { latex: "k = 1", color: "#22C55E", slider: { min: "-2", max: "2", step: "0.1" } },  
        { latex: "c = 0", color: "#22C55E", slider: { min: "-3", max: "3", step: "0.1" } },  
        { latex: "y = c", color: "#F97316", hidden: false, slider: { min: "-3", max: "3", step: "0.1" } },  
      ],  
    },  
    concepts: [  
      {  
        heading: "Parent Form",  
        visual: "A curve that climbs by multiplying — not adding. Each step right multiplies the height by the same factor.",  
        algebraic: "$y = b^x$ where $b>0$, $b\\neq 1$.",  
        formula: "y = b^x",  
      },  
      {  
        heading: "Growth vs. Decay",  
        visual: "Slide b above 1 — the curve explodes upward. Slide b between 0 and 1 — it decays toward zero.",  
        algebraic: "If $b>1$: growth. If $0<b<1$: decay. The horizontal asymptote is $y=0$ (or $y=c$ when shifted).",  
      },  
      {  
        heading: "General Form",  
        visual: "P₀ scales the starting height, k controls the speed, c shifts the asymptote up or down.",  
        algebraic: "$y = P_0 \\cdot b^{kx} + c$. Asymptote: $y=c$. y-intercept: $P_0 + c$.",  
        formula: "y = P_0\\, b^{kx} + c",  
      },  
      {  
        heading: "Applications",  
        visual: "Population doubling, radioactive decay, compound interest — all follow this single curve.",  
        algebraic: "Population: $P(t)=P_0(1+r)^t$. Half-life: $N(t)=N_0(\\tfrac12)^{t/h}$.",  
        formula: "A = P\\left(1+\\frac{r}{n}\\right)^{nt}",  
      },  
    ],  
    keyFormulas: [  
      { name: "Exponential growth", latex: "y = ab^x,\\; b>1", note: "Multiplies by b each unit" },  
      { name: "Compound interest", latex: "A = P(1+\\tfrac{r}{n})^{nt}", note: "n times per year" },  
      { name: "Continuous growth", latex: "A = Pe^{rt}", note: "Limit as n→∞" },  
    ],  
  },  
  {  
    slug: "rationals",  
    title: "Rational Functions",  
    tagline: "Asymptotes, holes, and the forbidden denominators.",  
    accent: "rational",  
    icon: "÷",  
    desmos: {  
      bounds: { left: -8, right: 8, bottom: -8, top: 8 },  
      expressions: [  
        { latex: "\\frac{a}{x-h} + k", color: "#F97316", slider: { min: "-3", max: "3", step: "0.1" } },  
        { latex: "a = 1", color: "#F97316", slider: { min: "-3", max: "3", step: "0.1" } },  
        { latex: "h = 0", color: "#EF4444", slider: { min: "-5", max: "5", step: "0.1" } },  
        { latex: "k = 0", color: "#3B82F6", slider: { min: "-5", max: "5", step: "0.1" } },  
        { latex: "x = h", color: "#EF4444", hidden: false, slider: { min: "-5", max: "5", step: "0.1" } },  
        { latex: "y = k", color: "#3B82F6", hidden: false, slider: { min: "-5", max: "5", step: "0.1" } },  
      ],  
    },  
    concepts: [  
      {  
        heading: "Parent Rational",  
        visual: "The reciprocal function — a hyperbola hugging both axes, never touching them.",  
        algebraic: "$y = \\tfrac{1}{x}$. Vertical asymptote: $x=0$. Horizontal asymptote: $y=0$.",  
        formula: "y = \\frac{1}{x}",  
      },  
      {  
        heading: "Vertical Asymptotes",  
        visual: "The graph sprints toward infinity at the forbidden x-value. Find where the denominator is zero — but the numerator isn't.",  
        algebraic: "Set denominator $=0$ (and verify numerator $\\neq 0$). Drag h to slide the red vertical line.",  
        formula: "x = h",  
      },  
      {  
        heading: "Horizontal Asymptotes",  
        visual: "The resting height the curve approaches as x runs to ±∞. Drag k to lift it.",  
        algebraic: "Compare degrees of numerator and denominator. For $\\tfrac{a}{x-h}+k$, it's $y=k$.",  
        formula: "y = k",  
      },  
      {  
        heading: "Holes",  
        visual: "A pinpoint gap — the curve approaches a real point but never reaches it. Happens when a factor cancels.",  
        algebraic: "If $(x-r)$ divides both numerator and denominator, there's a hole at $x=r$.",  
      },  
    ],  
    keyFormulas: [  
      { name: "Reciprocal parent", latex: "y = \\frac{1}{x}", note: "Hyperbola, asymptotes on axes" },  
      { name: "Shifted rational", latex: "y = \\frac{a}{x-h} + k", note: "VA: x=h, HA: y=k" },  
      { name: "Hole location", latex: "x = r \\text{ where factor cancels}", note: "Compute y by limit" },  
    ],  
  },  
  {  
    slug: "absolute-value",  
    title: "Absolute Value Functions",  
    tagline: "The V-shape — reflections and shifts in one clean fold.",  
    accent: "absolute",  
    icon: "|x|",  
    desmos: {  
      bounds: { left: -8, right: 8, bottom: -6, top: 8 },  
      expressions: [  
        { latex: "a|x-h| + k", color: "#EC4899", slider: { min: "-3", max: "3", step: "0.1" } },  
        { latex: "a = 1", color: "#EC4899", slider: { min: "-3", max: "3", step: "0.1" } },  
        { latex: "h = 0", color: "#EC4899", slider: { min: "-5", max: "5", step: "0.1" } },  
        { latex: "k = 0", color: "#EC4899", slider: { min: "-5", max: "5", step: "0.1" } },  
        { latex: "(h, k)", color: "#EF4444", hidden: false },  
      ],  
    },  
    concepts: [  
      {  
        heading: "Parent V-Shape",  
        visual: "Fold the line y=x in half along the y-axis — every negative output flips positive.",  
        algebraic: "$y = |x| = \\begin{cases} x & x \\ge 0 \\\\ -x & x < 0 \\end{cases}$. Vertex at origin.",  
        formula: "y = |x|",  
      },  
      {  
        heading: "Vertex Form",  
        visual: "Drag the red vertex — the V pivots around (h,k). a controls the opening steepness and direction.",  
        algebraic: "$y = a|x-h| + k$. Vertex at $(h,k)$. Opens up if $a>0$, down if $a<0$.",  
        formula: "y = a|x-h| + k",  
      },  
      {  
        heading: "Solving Equations",  
        visual: "Two candidate solutions — one from each arm of the V. Always verify in the original.",  
        algebraic: "$|x-h|=d \\iff x-h = \\pm d$.",  
        formula: "|A| = d \\implies A = \\pm d",  
      },  
    ],  
    keyFormulas: [  
      { name: "Absolute value parent", latex: "y = |x|", note: "Vertex at origin" },  
      { name: "Vertex form", latex: "y = a|x-h|+k", note: "Vertex (h,k)" },  
      { name: "Split rule", latex: "|A|=d \\Rightarrow A=\\pm d", note: "d ≥ 0 required" },  
    ],  
  },  
  {  
    slug: "inverses",  
    title: "Inverse Functions",  
    tagline: "Undoing — and the mirror across y = x.",  
    accent: "inverse",  
    icon: "↺",  
    desmos: {  
      bounds: { left: -6, right: 6, bottom: -6, top: 6 },  
      expressions: [  
        { latex: "f(x) = x^3", color: "#14B8A6" },  
        { latex: "f^{-1}(x) = x^{1/3}", color: "#F97316" },  
        { latex: "y = x", color: "#94A3B8", hidden: false },  
        { latex: "(t, f(t))", color: "#EF4444", slider: { min: "-2", max: "2", step: "0.1" } },  
        { latex: "(f(t), t)", color: "#A855F7", hidden: false, slider: { min: "-2", max: "2", step: "0.1" } },  
      ],  
    },  
    concepts: [  
      {  
        heading: "What is an Inverse?",  
        visual: "An inverse undoes the original. If f sends 2 → 8, then f⁻¹ sends 8 → 2.",  
        algebraic: "$f^{-1}(f(x)) = x$ and $f(f^{-1}(x)) = x$.",  
        formula: "f^{-1}\\!\\big(f(x)\\big) = x",  
      },  
      {  
        heading: "Graphical Reflection",  
        visual: "The inverse is the original graph reflected across the line y = x. Watch the two moving points swap coordinates.",  
        algebraic: "If $(a,b)$ is on $f$, then $(b,a)$ is on $f^{-1}$.",  
      },  
      {  
        heading: "Finding the Inverse",  
        visual: "Swap x and y, then solve for y.",  
        algebraic: "Step 1: replace $f(x)$ with $y$. Step 2: swap $x \\leftrightarrow y$. Step 3: solve for $y$.",  
        formula: "y = f(x) \\xrightarrow{\\text{swap}} x = f(y) \\xrightarrow{\\text{solve}} y = f^{-1}(x)",  
      },  
      {  
        heading: "When Does It Exist?",  
        visual: "Only one-to-one functions have inverses. If a horizontal line cuts the graph twice, no inverse (without restricting domain).",  
        algebraic: "Pass the horizontal line test → one-to-one → invertible.",  
      },  
    ],  
    keyFormulas: [  
      { name: "Inverse identity", latex: "f^{-1}(f(x)) = x", note: "f⁻¹ undoes f" },  
      { name: "Reflection", latex: "(a,b) \\in f \\Rightarrow (b,a) \\in f^{-1}", note: "Across y = x" },  
      { name: "Domain/range swap", latex: "\\text{dom}(f^{-1}) = \\text{ran}(f)", note: "Inputs and outputs exchange" },  
    ],  
  },  
  {  
    slug: "piecewise",  
    title: "Piecewise Functions",  
    tagline: "Different rules on different intervals — one graph, many pieces.",  
    accent: "piecewise",  
    icon: "⋏⊻",  
    desmos: {  
      bounds: { left: -6, right: 6, bottom: -6, top: 6 },  
      expressions: [  
        { latex: "y = \\begin{cases} x+2 & x < 0 \\\\ x^2 & 0 \\le x \\le 2 \\\\ 4 & x > 2 \\end{cases}", color: "#EAB308" },  
        { latex: "(0, 0)", color: "#EF4444", hidden: false },  
        { latex: "(2, 4)", color: "#EF4444", hidden: false },  
      ],  
    },  
    concepts: [  
      {  
        heading: "Building a Piecewise",  
        visual: "Each piece is its own function — but only on a specific x-interval. Open dots mean 'not included'; closed dots mean 'included'.",  
        algebraic: "$f(x) = \\begin{cases} \\text{rule}_1 & \\text{condition}_1 \\\\ \\text{rule}_2 & \\text{condition}_2 \\end{cases}$",  
        formula: "f(x) = \\begin{cases} x+2 & x<0 \\\\ x^2 & 0\\le x\\le 2 \\\\ 4 & x>2 \\end{cases}",  
      },  
      {  
        heading: "Continuity at the Joints",  
        visual: "At every boundary, check: do the pieces meet? A jump = discontinuity.",  
        algebraic: "For continuity at $x=c$: $\\lim_{x\\to c^-} f(x) = \\lim_{x\\to c^+} f(x) = f(c)$.",  
      },  
      {  
        heading: "Evaluating",  
        visual: "Find which interval the input falls into, then use that piece's rule.",  
        algebraic: "To find $f(1)$ in the example: $1 \\in [0,2]$, so $f(1) = 1^2 = 1$.",  
      },  
    ],  
    keyFormulas: [  
      { name: "Piecewise notation", latex: "f(x)=\\begin{cases} \\dots & \\dots \\\\ \\dots & \\dots \\end{cases}", note: "Rule per interval" },  
      { name: "Continuity check", latex: "\\lim_{x\\to c^-} f = \\lim_{x\\to c^+} f = f(c)", note: "At each boundary" },  
    ],  
  },  
  {  
    slug: "operations",  
    title: "Function Operations",  
    tagline: "Add, subtract, multiply, divide — and compose.",  
    accent: "operations",  
    icon: "∘",  
    desmos: {  
      bounds: { left: -6, right: 6, bottom: -6, top: 6 },  
      expressions: [  
        { latex: "f(x) = x^2 - 1", color: "#3B82F6" },  
        { latex: "g(x) = x + 1", color: "#22C55E" },  
        { latex: "f(x) + g(x)", color: "#A855F7", slider: { min: "-3", max: "3", step: "0.1" } },  
        { latex: "f(x) \\cdot g(x)", color: "#F97316", hidden: true },  
        { latex: "f(g(x))", color: "#EC4899", hidden: true },  
      ],  
    },  
    concepts: [  
      {  
        heading: "Arithmetic Combinations",  
        visual: "Add, subtract, multiply, or divide two functions point-by-point. The new graph is the pointwise combination.",  
        algebraic: "$(f+g)(x) = f(x)+g(x)$, $(f-g)(x)=f(x)-g(x)$, $(fg)(x)=f(x)g(x)$, $\\big(\\tfrac{f}{g}\\big)(x)=\\tfrac{f(x)}{g(x)}$ where $g(x)\\neq 0$.",  
        formula: "(f+g)(x) = f(x) + g(x)",  
      },  
      {  
        heading: "Composition",  
        visual: "Feed the output of one function into the input of another — a function inside a function.",  
        algebraic: "$(f \\circ g)(x) = f(g(x))$. Apply $g$ first, then $f$.",  
        formula: "(f \\circ g)(x) = f\\big(g(x)\\big)",  
      },  
      {  
        heading: "Decomposition",  
        visual: "Spot the inner function — the thing you'd compute first if you plugged in a number.",  
        algebraic: "If $h(x) = \\sqrt{x^2+1}$, then $h = f \\circ g$ with $g(x)=x^2+1$ and $f(u)=\\sqrt{u}$.",  
      },  
      {  
        heading: "Domain of Composition",  
        visual: "You can only feed f values that g actually produces — and that f can accept.",  
        algebraic: "$\\text{dom}(f\\circ g) = \\{x \\in \\text{dom}(g) : g(x) \\in \\text{dom}(f)\\}$.",  
      },  
    ],  
    keyFormulas: [  
      { name: "Sum", latex: "(f+g)(x) = f(x)+g(x)", note: "Add outputs" },  
      { name: "Composition", latex: "(f\\circ g)(x) = f(g(x))", note: "g first, then f" },  
      { name: "Domain of f∘g", latex: "\\{x \\in \\text{dom}(g) : g(x) \\in \\text{dom}(f)\\}", note: "Restriction cascade" },  
    ],  
  },  
  {
    slug: "trigonometry",
    title: "Trigonometric Functions",
    tagline: "Radian measure, the unit circle, and periodic graphs.",
    accent: "inverse",
    icon: "∿",
    desmos: {
      bounds: { left: -6.5, right: 6.5, bottom: -3, top: 3 },
      expressions: [
        { latex: "y = \\sin(x)", color: "#3B82F6" },
        { latex: "y = \\cos(x)", color: "#A855F7", hidden: true },
        { latex: "y = \\tan(x)", color: "#22C55E", hidden: true },
      ],
    },
    concepts: [
      {
        heading: "Radian Measure",
        visual: "Instead of degrees, angles are measured by the arc length they sweep on the unit circle. A full circle is 2π.",
        algebraic: "$\\pi \\text{ rad} = 180^\\circ$. $2\\pi \\text{ rad} = 360^\\circ$.",
        formula: "2\\pi = 360^\\circ",
      },
      {
        heading: "The Unit Circle",
        visual: "A circle of radius 1. The x-coordinate of a point is $\\cos(\\theta)$, the y-coordinate is $\\sin(\\theta)$.",
        algebraic: "$x^2 + y^2 = 1$. Coordinates: $(\\cos\\theta, \\sin\\theta)$.",
        formula: "\\cos^2\\theta + \\sin^2\\theta = 1",
      },
      {
        heading: "Periodic Functions",
        visual: "Sine and cosine repeat their patterns endlessly. The basic cycle repeats every $2\\pi$.",
        algebraic: "Period of $\\sin(x)$ and $\\cos(x)$ is $2\\pi$.",
        formula: "f(x + 2\\pi) = f(x)",
      },
    ],
    keyFormulas: [
      { name: "Pythagorean Identity", latex: "\\sin^2\\theta + \\cos^2\\theta = 1", note: "Core unit circle identity" },
      { name: "Conversion", latex: "\\pi \\text{ rad} = 180^\\circ", note: "Degrees to radians" },
      { name: "Period", latex: "T = 2\\pi", note: "For basic sin/cos" },
    ],
  },
  {
    slug: "sequences",
    title: "Sequences & Series",
    tagline: "Arithmetic, geometric, and recursive patterns.",
    accent: "operations",
    icon: "∑",
    desmos: {
      bounds: { left: 0, right: 10, bottom: -5, top: 100 },
      expressions: [
        { latex: "a_n = 2n + 3", color: "#3B82F6" },
        { latex: "S_n = \\sum_{i=1}^{n} (2i+3)", color: "#A855F7" },
      ],
    },
    concepts: [
      {
        heading: "Arithmetic Sequences",
        visual: "A pattern where each term increases by a constant difference (d). Like counting by 2s, but starting anywhere.",
        algebraic: "$a_n = a_1 + (n-1)d$.",
        formula: "a_n = a_1 + (n-1)d",
      },
      {
        heading: "Geometric Sequences",
        visual: "A pattern where each term is multiplied by a constant ratio (r). Like compound growth.",
        algebraic: "$a_n = a_1 \\cdot r^{n-1}$.",
        formula: "a_n = a_1 \\cdot r^{n-1}",
      },
      {
        heading: "Series & Summation",
        visual: "A series is the sum of the terms of a sequence. Drag the slider for n to watch the sum grow.",
        algebraic: "Arithmetic series: $S_n = \\frac{n}{2}(a_1 + a_n)$. Geometric series: $S_n = \\frac{a_1(1-r^n)}{1-r}$.",
        formula: "S_n = \\frac{n}{2}(2a_1 + (n-1)d)",
      },
    ],
    keyFormulas: [
      { name: "Arithmetic nth term", latex: "a_n = a_1 + (n-1)d", note: "d is common difference" },
      { name: "Geometric nth term", latex: "a_n = a_1 r^{n-1}", note: "r is common ratio" },
      { name: "Arithmetic Series", latex: "S_n = \\frac{n}{2}(a_1 + a_n)", note: "Sum of n terms" },
    ],
  }
];

export function getLesson(slug: string) {  
  return LESSONS.find(l => l.slug === slug);  
}
