import type { Formula } from "@/types";

export const FORMULAS: Formula[] = [  
  {  
    id: "fn-notation", name: "Function Notation", category: "function-basics",  
    latex: "f(x)",  
    description: "The output of function f at input x.",  
    variables: [{ symbol: "f", meaning: "Function name" }, { symbol: "x", meaning: "Input value" }],  
  },  
  {  
    id: "domain", name: "Domain", category: "function-basics",  
    latex: "\\text{dom}(f) = \\{x \\in \\mathbb{R} : f(x) \\text{ defined}\\}",  
    description: "Set of all valid inputs to f.",  
    variables: [{ symbol: "x", meaning: "Input value" }, { symbol: "f", meaning: "Function" }],  
  },  
  {  
    id: "range", name: "Range", category: "function-basics",  
    latex: "\\text{ran}(f) = \\{f(x) : x \\in \\text{dom}(f)\\}",  
    description: "Set of all outputs f can produce.",  
    variables: [{ symbol: "x", meaning: "Input value" }, { symbol: "f(x)", meaning: "Output value" }],  
  },  
  {  
    id: "transform-general", name: "General Transformation", category: "transformations",  
    latex: "y = a\\,f\\big(k(x-h)\\big) + v",  
    description: "All four transformations applied to parent f.",  
    variables: [  
      { symbol: "a", meaning: "Vertical stretch / reflection in x-axis" },  
      { symbol: "k", meaning: "Horizontal stretch / reflection in y-axis" },  
      { symbol: "h", meaning: "Horizontal shift (right when positive)", unit: "units" },  
      { symbol: "v", meaning: "Vertical shift (up when positive)", unit: "units" },  
    ],  
  },  
  {  
    id: "quad-standard", name: "Quadratic Standard Form", category: "quadratics",  
    latex: "y = ax^2 + bx + c",  
    description: "Polynomial form. y-intercept is c.",  
    variables: [  
      { symbol: "a", meaning: "Opens up if positive, down if negative; controls width" },  
      { symbol: "b", meaning: "Linear coefficient" },  
      { symbol: "c", meaning: "y-intercept" },  
    ],  
  },  
  {  
    id: "quad-vertex", name: "Quadratic Vertex Form", category: "quadratics",  
    latex: "y = a(x-h)^2 + k",  
    description: "Vertex at (h, k). Axis of symmetry x = h.",  
    variables: [  
      { symbol: "a", meaning: "Stretch / direction" },  
      { symbol: "h", meaning: "x-coordinate of vertex", unit: "units" },  
      { symbol: "k", meaning: "y-coordinate of vertex", unit: "units" },  
    ],  
  },  
  {  
    id: "quad-factored", name: "Quadratic Factored Form", category: "quadratics",  
    latex: "y = a(x-r_1)(x-r_2)",  
    description: "Roots visible at x = r₁ and x = r₂.",  
    variables: [  
      { symbol: "a", meaning: "Stretch / direction" },  
      { symbol: "r_1", meaning: "First x-intercept" },  
      { symbol: "r_2", meaning: "Second x-intercept" },  
    ],  
  },  
  {  
    id: "quad-formula", name: "Quadratic Formula", category: "quadratics",  
    latex: "x = \\frac{-b \\pm \\sqrt{b^2-4ac}}{2a}",  
    description: "Solves ax² + bx + c = 0.",  
    variables: [  
      { symbol: "a,b,c", meaning: "Coefficients of ax²+bx+c" },  
      { symbol: "x", meaning: "Roots of the equation" },  
    ],  
  },  
  {  
    id: "discriminant", name: "Discriminant", category: "quadratics",  
    latex: "\\Delta = b^2 - 4ac",  
    description: "Δ>0 two real roots, Δ=0 one repeated root, Δ<0 no real roots.",  
    variables: [{ symbol: "a,b,c", meaning: "Coefficients of ax²+bx+c" }],  
  },  
  {  
    id: "exp-growth", name: "Exponential Growth", category: "exponentials",  
    latex: "y = ab^x,\\; b>1",  
    description: "Multiplies by b each unit increase in x.",  
    variables: [  
      { symbol: "a", meaning: "Initial value (y-intercept)" },  
      { symbol: "b", meaning: "Growth factor per unit" },  
      { symbol: "x", meaning: "Number of periods" },  
    ],  
  },  
  {  
    id: "compound-interest", name: "Compound Interest", category: "exponentials",  
    latex: "A = P\\left(1+\\frac{r}{n}\\right)^{nt}",  
    description: "Amount after t years with rate r compounded n times per year.",  
    variables: [  
      { symbol: "A", meaning: "Final amount", unit: "currency" },  
      { symbol: "P", meaning: "Principal (initial)", unit: "currency" },  
      { symbol: "r", meaning: "Annual interest rate", unit: "decimal" },  
      { symbol: "n", meaning: "Compounding periods per year" },  
      { symbol: "t", meaning: "Time", unit: "years" },  
    ],  
  },  
  {  
    id: "continuous-growth", name: "Continuous Growth", category: "exponentials",  
    latex: "A = Pe^{rt}",  
    description: "Limit of compound interest as n → ∞.",  
    variables: [  
      { symbol: "P", meaning: "Principal", unit: "currency" },  
      { symbol: "e", meaning: "Euler's number ≈ 2.71828" },  
      { symbol: "r", meaning: "Continuous rate", unit: "per year" },  
      { symbol: "t", meaning: "Time", unit: "years" },  
    ],  
  },  
  {  
    id: "half-life", name: "Half-Life", category: "exponentials",  
    latex: "N(t) = N_0\\left(\\frac{1}{2}\\right)^{t/h}",  
    description: "Decay model with half-life h.",  
    variables: [  
      { symbol: "N_0", meaning: "Initial quantity" },  
      { symbol: "t", meaning: "Elapsed time" },  
      { symbol: "h", meaning: "Half-life" },  
    ],  
  },  
  {  
    id: "rational-shifted", name: "Shifted Rational", category: "rationals",  
    latex: "y = \\frac{a}{x-h} + k",  
    description: "VA: x = h, HA: y = k.",  
    variables: [  
      { symbol: "a", meaning: "Stretch / direction" },  
      { symbol: "h", meaning: "Vertical asymptote location" },  
      { symbol: "k", meaning: "Horizontal asymptote location" },  
    ],  
  },  
  {  
    id: "abs-vertex", name: "Absolute Value Vertex Form", category: "absolute-value",  
    latex: "y = a|x-h| + k",  
    description: "Vertex at (h, k). Opens up if a > 0.",  
    variables: [  
      { symbol: "a", meaning: "Stretch / opening direction" },  
      { symbol: "h", meaning: "x-coordinate of vertex" },  
      { symbol: "k", meaning: "y-coordinate of vertex" },  
    ],  
  },  
  {  
    id: "abs-split", name: "Absolute Value Split", category: "absolute-value",  
    latex: "|A| = d \\implies A = \\pm d",  
    description: "Solving absolute value equations (requires d ≥ 0).",  
    variables: [{ symbol: "A", meaning: "Algebraic expression" }, { symbol: "d", meaning: "Non-negative constant" }],  
  },  
  {  
    id: "inv-identity", name: "Inverse Identity", category: "inverses",  
    latex: "f^{-1}\\!\\big(f(x)\\big) = x",  
    description: "Inverse undoes the original function.",  
    variables: [{ symbol: "f^{-1}", meaning: "Inverse function of f" }],  
  },  
  {  
    id: "comp", name: "Function Composition", category: "operations",  
    latex: "(f \\circ g)(x) = f\\big(g(x)\\big)",  
    description: "Apply g first, then f.",  
    variables: [  
      { symbol: "f \\circ g", meaning: "f composed with g" },  
      { symbol: "g(x)", meaning: "Inner function (applied first)" },  
      { symbol: "f", meaning: "Outer function (applied second)" },  
    ],  
  },  
  {  
    id: "comp-domain", name: "Composition Domain", category: "operations",  
    latex: "\\text{dom}(f\\circ g) = \\{x \\in \\text{dom}(g) : g(x) \\in \\text{dom}(f)\\}",  
    description: "x must be valid for g, and g(x) must be valid for f.",  
    variables: [],  
  },  
];

