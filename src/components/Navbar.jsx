import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Navbar() {
  const navRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      ref={navRef}
      className={`fixed top-6 left-1/2 -translate-x-1/2 z-40 transition-all duration-500 ease-out border rounded-[2rem] ${
        scrolled 
          ? 'bg-surface/80 backdrop-blur-xl border-border py-3 px-6 w-[90%] max-w-5xl shadow-2xl'
          : 'bg-transparent border-transparent py-4 w-full max-w-6xl px-6'
      }`}
    >
      <div className="flex items-center justify-between">
        <a href="#" className="font-display text-2xl font-extrabold tracking-tight flex items-center">
          <span className="text-accent">F</span>
          <span className="text-primary">orge</span>
        </a>
        
        <div className="hidden md:flex items-center gap-8 font-mono text-sm uppercase tracking-widest text-muted">
          <a href="#work" className="hover:text-primary transition-colors hover:-translate-y-[1px] transform inline-block">Work</a>
          <a href="#services" className="hover:text-primary transition-colors hover:-translate-y-[1px] transform inline-block">Services</a>
          <a href="#about" className="hover:text-primary transition-colors hover:-translate-y-[1px] transform inline-block">About</a>
        </div>
        
        <a href="#book" className="group relative overflow-hidden bg-surface border border-border px-4 py-2 rounded-full font-mono text-[10px] sm:text-xs uppercase tracking-widest hover:scale-[1.03] transition-transform duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] block">
          <span className="absolute inset-0 w-full h-full bg-accent translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-out"></span>
          <span className="relative z-10 group-hover:text-black transition-colors duration-300">Book Call</span>
        </a>
      </div>
    </nav>
  );
}
