import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { useAnimationFrame } from 'motion/react';
import CustomCursor from './components/CustomCursor';
import TerminalOverlay from './components/TerminalOverlay';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import ProjectShowcase from './components/ProjectShowcase';
import Skills from './components/Skills';
import Contact from './components/Contact';

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Initialize Lenis for smooth scrolling
    lenisRef.current = new Lenis({
      lerp: 0.1, // Smoothness intensity
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    return () => {
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Sync Lenis with Framer Motion's frame loop for 60fps lagless experience
  useAnimationFrame((time) => {
    lenisRef.current?.raf(time);
  });

  return (
    <main className="relative min-h-screen w-full bg-background selection:bg-accent selection:text-background">
      <CustomCursor />
      <TerminalOverlay />
      <Header />
      
      <Hero />
      <About />
      <ProjectShowcase />
      <Skills />
      <Contact />
      
      {/* Footer / Outro */}
      <footer className="flex flex-col items-center justify-center border-t border-white/5 py-12 pb-24 text-center">
        <p className="font-mono text-xs text-white/30">
          Built with React, Framer Motion & Tailwind.
        </p>
        <p className="mt-2 text-sm text-white/50">
          © {new Date().getFullYear()} Digital Engineer.
        </p>
      </footer>
    </main>
  );
}
