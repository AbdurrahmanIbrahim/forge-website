import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const containerRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo(textRef.current.children, 
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, stagger: 0.2, duration: 1, ease: "power3.out",
          scrollTrigger: {
            trigger: textRef.current,
            start: "top 80%",
          }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={containerRef} className="py-32 px-6 relative z-10 bg-surface border-y border-border overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto relative z-10">
        <h2 className="font-display font-extrabold text-4xl md:text-5xl text-primary leading-tight mb-12 text-center md:text-left">Who We Are</h2>
        
        <div ref={textRef} className="space-y-8 font-body text-lg md:text-xl text-[#b0b0b0] leading-relaxed">
          <p className="text-primary font-semibold text-2xl">
            Forge is Mike Langdon and Abdul.
          </p>
          
          <p>
            Mike ran one of the most successful e-commerce agencies in Sydney and manages a property portfolio in Colombia. He knows what it's like to run a business where half your day disappears into work that shouldn't need a human.
          </p>
          
          <p>
            Abdul is a systems architect who builds complex AI automations that actually hold up in production.
          </p>

          <p className="border-l border-accent pl-6 py-2 my-8 text-primary italic text-2xl font-display">
            Not prototypes. Not demos. Systems that run every day without breaking.
          </p>
          
          <p>
            We started by building AI systems for our own businesses. When they worked, other business owners started asking us to build the same for them.
          </p>
          
          <p className="text-primary font-semibold mt-12 bg-background border border-border p-8 rounded-[2rem] inline-block shadow-lg">
            That's Forge. We audit. We build. And the systems work — <span className="text-accent underline decoration-accent/50 underline-offset-4">because we use them ourselves.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
