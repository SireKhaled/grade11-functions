import type { Flashcard } from "@/types";

export const FLASHCARDS: Flashcard[] = [
  // Chapter 1: Functions & Quadratics
  { id: "fc1", topic: "function-basics", front: "What is the difference between a relation and a function?", back: "A relation maps $x$ to $y$; a function maps every $x$ to exactly ONE $y$-value. Functions pass the vertical line test." },
  { id: "fc2", topic: "function-basics", front: "How do you write 'all real numbers' in set notation?", back: "$\\{x \\in \\mathbb{R}\\}$" },
  { id: "fc3", topic: "quadratics", front: "What is the vertex form of a quadratic function?", back: "$y = a(x-h)^2 + k$, where $(h,k)$ is the vertex." },
  { id: "fc4", topic: "quadratics", front: "What does the discriminant ($\\Delta = b^2 - 4ac$) tell you?", back: "$\\Delta > 0$: two real roots. $\\Delta = 0$: one real root. $\\Delta < 0$: no real roots." },
  { id: "fc5", topic: "quadratics", front: "What are the steps to complete the square?", back: "1. Bracket first 2 terms. 2. Factor out $a$. 3. Divide middle term by 2 and square it. 4. Add & subtract inside. 5. Factor the perfect square." },
  { id: "fc6", topic: "absolute-value", front: "How do you simplify an entire radical like $\\sqrt{54}$?", back: "Find the largest perfect square factor: $\\sqrt{9 \\times 6} = 3\\sqrt{6}$." },
  { id: "fc7", topic: "absolute-value", front: "Can you add $\\sqrt{2}$ and $\\sqrt{3}$?", back: "No. You can only add or subtract 'like radicals' (same radicand)." },
  { id: "fc8", topic: "operations", front: "How do you solve a linear-quadratic system?", back: "Set the equations equal to each other (Substitution), rearrange to standard form ($ax^2+bx+c=0$), and solve for $x$." },
  { id: "fc9", topic: "operations", front: "What is a tangent line?", back: "A line that touches a curve at exactly one point. In a lin-quad system, it means the discriminant ($\\Delta$) is exactly 0." },

  // Chapter 2: Transformations & Rationals
  { id: "fc10", topic: "transformations", front: "In $y = a f(k(x-d)) + c$, what does $a$ do?", back: "Vertical stretch/compression by $|a|$. If $a < 0$, reflect over the x-axis." },
  { id: "fc11", topic: "transformations", front: "In $y = a f(k(x-d)) + c$, what does $k$ do?", back: "Horizontal stretch/compression by $1/|k|$. If $k < 0$, reflect over the y-axis." },
  { id: "fc12", topic: "transformations", front: "What is the order of transformations?", back: "1. Stretches, compressions, and reflections. 2. Translations (shifts)." },
  { id: "fc13", topic: "rationals", front: "What is the golden rule of rational expressions?", back: "The denominator can NEVER equal zero. You must state restrictions before cancelling factors." },
  { id: "fc14", topic: "rationals", front: "How do you divide rational expressions?", back: "Keep the first fraction, change the sign to multiplication, and flip the second fraction (reciprocal)." },
  { id: "fc15", topic: "inverses", front: "Algebraically, how do you find the inverse of a function?", back: "1. Replace $f(x)$ with $y$. 2. Swap $x$ and $y$. 3. Solve for $y$. 4. Replace $y$ with $f^{-1}(x)$." },
  { id: "fc16", topic: "inverses", front: "Graphically, what is the relationship between $f(x)$ and $f^{-1}(x)$?", back: "The inverse is a reflection across the line $y = x$. The domain and range swap." },

  // Chapter 3: Exponentials
  { id: "fc17", topic: "exponentials", front: "How do you tell if $y = a(b)^x$ is growth or decay?", back: "Growth if $b > 1$. Decay if $0 < b < 1$." },
  { id: "fc18", topic: "exponentials", front: "What is the formula for compound interest?", back: "$A = P(1 + \\frac{r}{n})^{nt}$" },
  { id: "fc19", topic: "exponentials", front: "What is the formula for half-life?", back: "$A = a(\\frac{1}{2})^{\\frac{t}{h}}$, where $h$ is the half-life period." },

  // Chapter 4 & 5: Trigonometry
  { id: "fc20", topic: "trigonometry", front: "What does the CAST rule stand for?", back: "Quadrant 1: All positive. Q2: Sin positive. Q3: Tan positive. Q4: Cos positive." },
  { id: "fc21", topic: "trigonometry", front: "When do you use the Sine Law?", back: "Oblique triangles when you know: 2 sides + 1 opposite angle, OR 2 angles + 1 side." },
  { id: "fc22", topic: "trigonometry", front: "When do you use the Cosine Law?", back: "Oblique triangles when you know: 2 sides + the contained angle, OR all 3 sides." },
  { id: "fc23", topic: "trigonometry", front: "In $y = a \\sin(k(x-d)) + c$, how do you find the period?", back: "$\\text{Period} = \\frac{360^\\circ}{|k|}$" },
  { id: "fc24", topic: "trigonometry", front: "How do you find the amplitude of a sinusoidal function?", back: "$|a|$, which is half the distance between the max and min values." },

  // Chapter 6: Discrete Functions
  { id: "fc25", topic: "sequences", front: "What is the formula for the nth term of an arithmetic sequence?", back: "$t_n = a + (n-1)d$, where $a$ is the first term and $d$ is the common difference." },
  { id: "fc26", topic: "sequences", front: "What is the formula for the nth term of a geometric sequence?", back: "$t_n = a \\cdot r^{n-1}$, where $r$ is the common ratio." },
  { id: "fc27", topic: "sequences", front: "How do you find the sum of an arithmetic series?", back: "$S_n = \\frac{n}{2}[2a + (n-1)d]$ OR $S_n = \\frac{n}{2}(t_1 + t_n)$" },
  { id: "fc28", topic: "sequences", front: "What is a recursive formula?", back: "A formula where the next term is calculated based on the previous term(s), e.g., $t_n = 2t_{n-1} + 3$." },
  { id: "fc29", topic: "sequences", front: "How is Pascal's Triangle used in binomial expansions?", back: "The coefficients for the expansion of $(a+b)^n$ are found in the $n$-th row of Pascal's Triangle." },
];
