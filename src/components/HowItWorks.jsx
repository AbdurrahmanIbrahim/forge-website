import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AbstractAuditNode, AbstractBuildNode, AbstractSupportNode } from './AnimatedIcons';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    num: "01",
    title: "Audit",
    desc: "We analyze your entire operating flow to identify high-leverage bottlenecks.",
    icon: AbstractAuditNode
  },
  {
    num: "02",
    title: "Build",
    desc: "We architect and deploy headless automated systems that just work.",
    icon: AbstractBuildNode
  },
  {
    num: "03",
    title: "Support",
    desc: "We monitor, maintain, and infinitely optimize the infrastructure.",
    icon: AbstractSupportNode
  }
];

export default function HowItWorks() {
  const sectionRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Optional: Add a simple scroll animation for the steps
      gsap.fromTo(".step-card", 
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1, stagger: 0.2, duration: 1, ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          }
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="work" ref={sectionRef} className="py-32 px-6 bg-background relative z-10 border-t border-border overflow-hidden">
      {/* Background glow for the section */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 blur-[120px] rounded-[100%] z-0 pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <h2 className="font-display font-semibold text-3xl md:text-5xl text-primary leading-[1.15] mb-20 text-center">Protocol Architecture</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {steps.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <div key={index} className="step-card flex flex-col items-center text-center group">
                <div className="w-32 h-32 mb-8 bg-surface border border-white/5 rounded-[2rem] flex items-center justify-center relative shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:shadow-[0_20px_40px_-15px_rgba(255,74,28,0.2)]">
                  <IconComponent />
                </div>
                
                <h3 className="font-display text-2xl font-semibold mb-4 text-primary flex items-center gap-3">
                  <span className="font-mono text-sm text-accent tracking-widest">{step.num}</span> 
                  {step.title}
                </h3>
                
                <p className="font-body text-base text-muted leading-relaxed max-w-sm">
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
