import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function Hero() {
  const comp = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo(".animate-up", 
        { y: 40, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          duration: 1, 
          stagger: 0.15, 
          ease: "power3.out",
          delay: 0.2
        }
      );
    }, comp);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={comp} className="relative min-h-[100dvh] flex items-center justify-center pt-24 pb-12 px-6 overflow-hidden bg-background">
      {/* Vercel-like Architectural Grid */}
      <div className="absolute inset-0 bg-grid opacity-30 z-0 mask-image-gradient-center"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/10 blur-[120px] rounded-full z-0 pointer-events-none"></div>

      <div className="relative z-10 max-w-5xl w-full flex flex-col items-center text-center">
        <h1 className="animate-up font-display font-extrabold text-5xl md:text-7xl lg:text-8xl leading-[1.2] md:leading-[1.15] tracking-tight mb-8">
          We find where your business is wasting time and money.<br/>
          <span className="text-accent">Then we build AI systems to fix it.</span>
        </h1>
        
        <p className="animate-up font-body text-lg md:text-2xl text-muted max-w-3xl leading-relaxed mb-12">
          Forge is an AI consultancy for business owners who know they need automation but don't know where to start. We audit your operations, identify the biggest opportunities, and build the systems that make them happen.
        </p>

        <a href="#book" className="animate-up group relative overflow-hidden bg-accent text-white px-8 py-4 rounded-full font-mono text-sm uppercase tracking-widest hover:scale-[1.03] transition-transform duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] mb-12 inline-flex items-center gap-2 shadow-[0_0_40px_-10px_rgba(255,77,28,0.5)]">
          <span className="absolute inset-0 w-full h-full bg-white translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-out"></span>
          <span className="relative z-10 group-hover:text-accent transition-colors duration-300 font-bold">Book a Free Discovery Call</span>
        </a>

        <div className="animate-up border-t border-border pt-8 mt-4 w-full max-w-4xl opacity-80">
          <p className="font-mono text-xs uppercase tracking-widest text-[#a0a0a0] leading-loose">
            We've built systems for healthcare, publishing, and e-commerce businesses —<br className="hidden md:block" />
            <span className="text-primary font-semibold">saving 40+ hours a month</span> and <span className="text-primary font-semibold">driving $30k+ in revenue</span>.
          </p>
        </div>
      </div>
      
    </section>
  );
}
