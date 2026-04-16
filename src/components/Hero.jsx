import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import TransformationGraphic from './TransformationGraphic';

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
    <section ref={comp} className="relative min-h-[100dvh] flex items-center justify-center pt-24 pb-12 px-6 overflow-hidden bg-[#16161A]">

      <div className="relative z-10 max-w-5xl w-full flex flex-col items-center text-center">
        

        <h1 className="animate-up font-display font-semibold text-5xl md:text-7xl lg:text-8xl leading-[1.05] tracking-tight mb-8">
          We find where your business is wasting time and money.<br/>
          <span className="text-accent">Then we build AI systems to fix it.</span>
        </h1>
        
        <TransformationGraphic />
        
        <p className="animate-up font-body text-lg md:text-2xl text-primary max-w-3xl leading-[1.6] mb-12 font-normal">
          AI consultancy for business owners who know they need automation - but don't know where to start. We audit your operations, identify the biggest opportunities, and build the systems that make them happen.
        </p>

        <a href="#book" className="animate-up relative bg-accent text-white px-8 py-4 rounded-full font-mono text-[13px] uppercase tracking-[0.12em] hover:scale-[1.02] hover:bg-[#ff5a30] transition-all duration-200 ease-out mb-12 inline-flex items-center gap-2 shadow-[0_0_30px_-5px_rgba(255,74,28,0.6)] font-bold">
          Book a Free Discovery Call
        </a>

      </div>
    </section>
  );
}
