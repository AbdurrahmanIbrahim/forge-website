import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function CTA() {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo(containerRef.current.children, 
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, stagger: 0.15, duration: 1, ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
          }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="book" className="py-32 px-6 relative z-10 bg-background overflow-hidden relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-accent/5 blur-[120px] rounded-[100%] z-0 pointer-events-none"></div>
      
      <div ref={containerRef} className="max-w-4xl mx-auto text-center relative z-10">
        <div className="inline-flex items-center gap-3 mb-8 bg-[#141418]/60 backdrop-blur-xl border border-white/5 px-5 py-2.5 rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.12)]">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-[pulse_2s_ease-in-out_infinite] shadow-[0_0_10px_rgba(34,197,94,0.6)]"></span>
          <span className="font-mono text-[10px] md:text-xs uppercase tracking-widest text-primary font-medium">System Operational</span>
        </div>
        
        <h2 className="font-display font-extrabold text-5xl md:text-7xl text-primary leading-tight mb-8">
          Let's find out where AI can save you time and money.
        </h2>
        
        <p className="font-body text-xl text-muted max-w-2xl mx-auto leading-relaxed mb-12">
          Book a free 15-minute discovery call. We'll ask about your business, your bottlenecks, and whether an AI Opportunity Map makes sense for you. No pitch. No pressure. <span className="text-primary border-b border-accent/50 pb-1 pb-0.5">Just a conversation.</span>
        </p>
        
        <a 
          href="https://calendly.com/" 
          target="_blank"
          rel="noreferrer"
          className="relative inline-flex items-center gap-3 bg-accent text-white px-10 py-5 rounded-full font-mono text-[13px] uppercase tracking-[0.12em] hover:scale-[1.02] hover:bg-[#ff5a30] transition-all duration-200 ease-out shadow-[0_0_50px_-10px_rgba(255,74,28,0.6)] font-bold mx-auto"
        >
          Book a Discovery Call
          <svg className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </a>
      </div>
    </section>
  );
}
