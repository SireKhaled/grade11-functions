import type { Formula } from "@/types";

export const FORMULAS: Formula[] = [
  // Chapter 1
  {
    id: "quad-vertex", name: "Quadratic Vertex Form", category: "quadratics",
    latex: "y = a(x-h)^2 + k",
    description: "Used to easily find the vertex and axis of symmetry.",
    variables: [
      { symbol: "a", meaning: "Stretch/compression. Opens up if positive, down if negative." },
      { symbol: "h", meaning: "x-coordinate of the vertex", unit: "units" },
      { symbol: "k", meaning: "y-coordinate of the vertex", unit: "units" },
    ],
  },
  {
    id: "quad-formula", name: "Quadratic Formula", category: "quadratics",
    latex: "x = \\frac{-b \\pm \\sqrt{b^2-4ac}}{2a}",
    description: "Solves any quadratic equation $ax^2 + bx + c = 0$ for exact roots.",
    variables: [
      { symbol: "a,b,c", meaning: "Coefficients from standard form $ax^2+bx+c$" },
      { symbol: "x", meaning: "The roots (x-intercepts)" },
    ],
  },
  {
    id: "discriminant", name: "Discriminant", category: "quadratics",
    latex: "\\Delta = b^2 - 4ac",
    description: "Determines the number of real roots without solving the equation.",
    variables: [{ symbol: "a,b,c", meaning: "Coefficients from standard form" }],
  },
  {
    id: "radical-mult", name: "Multiplying Radicals", category: "absolute-value",
    latex: "(a\\sqrt{b})(c\\sqrt{d}) = ac\\sqrt{bd}",
    description: "Multiply coefficients together and radicands together.",
    variables: [{ symbol: "a,c", meaning: "Coefficients" }, { symbol: "b,d", meaning: "Radicands (inside the root)" }],
  },

  // Chapter 2
  {
    id: "transform-general", name: "General Transformation", category: "transformations",
    latex: "y = a\\,f\\big(k(x-d)\\big) + c",
    description: "Applies vertical/horizontal stretches, reflections, and translations to a parent function.",
    variables: [
      { symbol: "a", meaning: "Vertical stretch/compression. Negative = reflect over x-axis." },
      { symbol: "k", meaning: "Horizontal stretch/compression (factor of 1/|k|). Negative = reflect over y-axis." },
      { symbol: "d", meaning: "Horizontal shift (right if positive)", unit: "units" },
      { symbol: "c", meaning: "Vertical shift (up if positive)", unit: "units" },
    ],
  },
  {
    id: "rational-div", name: "Dividing Rationals", category: "rationals",
    latex: "\\frac{A}{B} \\div \\frac{C}{D} = \\frac{A \\cdot D}{B \\cdot C}",
    description: "Keep the first fraction, change to multiplication, flip the second fraction.",
    variables: [
      { symbol: "A,C", meaning: "Numerators" },
      { symbol: "B,D", meaning: "Denominators (cannot be zero)" },
    ],
  },

  // Chapter 3
  {
    id: "compound-interest", name: "Compound Interest", category: "exponentials",
    latex: "A = P\\left(1+\\frac{r}{n}\\right)^{nt}",
    description: "Calculates interest earned on both the principal and accumulated interest.",
    variables: [
      { symbol: "A", meaning: "Final amount", unit: "currency" },
      { symbol: "P", meaning: "Principal (initial deposit)", unit: "currency" },
      { symbol: "r", meaning: "Annual interest rate", unit: "decimal" },
      { symbol: "n", meaning: "Compounding periods per year" },
      { symbol: "t", meaning: "Time", unit: "years" },
    ],
  },
  {
    id: "half-life", name: "Half-Life Formula", category: "exponentials",
    latex: "A = a\\left(\\frac{1}{2}\\right)^{\\frac{t}{h}}",
    description: "Models radioactive decay where mass halves every $h$ units of time.",
    variables: [
      { symbol: "a", meaning: "Initial mass" },
      { symbol: "t", meaning: "Total elapsed time" },
      { symbol: "h", meaning: "Half-life duration" },
    ],
  },

  // Chapter 4 & 5
  {
    id: "sine-law", name: "Sine Law", category: "trigonometry",
    latex: "\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C}",
    description: "Used on non-right triangles. Requires an angle and its opposite side.",
    variables: [
      { symbol: "a,b,c", meaning: "Side lengths" },
      { symbol: "A,B,C", meaning: "Angles opposite to sides a,b,c respectively", unit: "degrees" },
    ],
  },
  {
    id: "cosine-law", name: "Cosine Law", category: "trigonometry",
    latex: "c^2 = a^2 + b^2 - 2ab\\cos C",
    description: "Used on non-right triangles. Requires two sides and the contained angle, or 3 sides.",
    variables: [
      { symbol: "a,b,c", meaning: "Side lengths" },
      { symbol: "C", meaning: "Angle contained between sides a and b", unit: "degrees" },
    ],
  },
  {
    id: "sinusoidal", name: "Sinusoidal Function", category: "trigonometry",
    latex: "y = a \\sin(k(x-d)) + c",
    description: "Models periodic behavior like tides or Ferris wheels.",
    variables: [
      { symbol: "a", meaning: "Amplitude (half distance between max & min)" },
      { symbol: "k", meaning: "Affects period. Period = 360/|k|", unit: "degrees" },
      { symbol: "d", meaning: "Phase shift (horizontal shift)" },
      { symbol: "c", meaning: "Vertical shift (middle axis)" },
    ],
  },

  // Chapter 6
  {
    id: "arith-term", name: "Arithmetic nth Term", category: "sequences",
    latex: "t_n = a + (n-1)d",
    description: "Finds any term in an arithmetic sequence.",
    variables: [
      { symbol: "a", meaning: "First term" },
      { symbol: "n", meaning: "Term number" },
      { symbol: "d", meaning: "Common difference" },
    ],
  },
  {
    id: "geom-term", name: "Geometric nth Term", category: "sequences",
    latex: "t_n = a \\cdot r^{n-1}",
    description: "Finds any term in a geometric sequence.",
    variables: [
      { symbol: "a", meaning: "First term" },
      { symbol: "r", meaning: "Common ratio" },
      { symbol: "n", meaning: "Term number" },
    ],
  },
  {
    id: "arith-series", name: "Arithmetic Series Sum", category: "sequences",
    latex: "S_n = \\frac{n}{2}(2a + (n-1)d)",
    description: "Sums the first $n$ terms of an arithmetic sequence.",
    variables: [
      { symbol: "n", meaning: "Number of terms" },
      { symbol: "a", meaning: "First term" },
      { symbol: "d", meaning: "Common difference" },
    ],
  },
  {
    id: "geom-series", name: "Geometric Series Sum", category: "sequences",
    latex: "S_n = \\frac{a(r^n - 1)}{r - 1}",
    description: "Sums the first $n$ terms of a geometric sequence.",
    variables: [
      { symbol: "a", meaning: "First term" },
      { symbol: "r", meaning: "Common ratio" },
      { symbol: "n", meaning: "Number of terms" },
    ],
  },
];
