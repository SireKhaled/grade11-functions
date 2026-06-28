import type { Metadata } from "next";  
import { Inter, Source_Serif_4, JetBrains_Mono } from "next/font/google";  
import "./globals.css";  
import Nav from "@/components/Nav";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });  
const serif = Source_Serif_4({ subsets: ["latin"], variable: "--font-serif", display: "swap" });  
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {  
  title: "Master Functions Visually — Grade 11 Functions",  
  description: "A premium interactive platform for mastering Grade 11 Functions. See it. Move it. Understand it.",  
};

export default function RootLayout({ children }: { children: React.ReactNode }) {  
  return (  
    <html lang="en" className={`${sans.variable} ${serif.variable} ${mono.variable}`}>  
      <body className="min-h-screen bg-graph-paper">
  
        <Nav />  
        <main className="pt-16">{children}</main>  
      </body>  
    </html>  
  );  
}

