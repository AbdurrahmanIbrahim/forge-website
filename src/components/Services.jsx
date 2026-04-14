import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Services() {
  const comp = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo(".service-card", 
        { y: 40, opacity: 0, scale: 0.95 },
        {
          y: 0, opacity: 1, scale: 1, stagger: 0.15, duration: 0.8, ease: "power2.out",
          scrollTrigger: {
            trigger: comp.current,
            start: "top 75%",
          }
        }
      );
    }, comp);
    return () => ctx.revert();
  }, []);

  return (
    <section id="services" ref={comp} className="py-24 px-6 relative z-10 bg-background border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="text-center md:text-left mb-16 md:mb-24 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <h2 className="font-display font-extrabold text-4xl md:text-5xl text-primary leading-tight">How We Work</h2>
            <p className="font-mono text-sm text-accent uppercase tracking-widest mt-4">Three ways to work with us, depending on where you are.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-start">
          
          {/* Service 1 */}
          <div className="service-card flex flex-col h-full bg-surface border-2 border-accent rounded-[2rem] p-8 relative overflow-hidden shadow-[0_0_30px_-15px_rgba(255,77,28,0.3)] hover:-translate-y-2 transition-transform duration-500">
            <div className="absolute top-0 right-0 bg-accent text-white font-mono text-[10px] uppercase tracking-wider py-1 px-4 rounded-bl-xl font-bold">Start Here</div>
            <h3 className="font-display text-2xl font-bold mb-2">AI Opportunity Map</h3>
            <div className="font-mono text-xl text-primary mb-6">Starting at $750 <span className="text-xs text-muted">(launch pricing)</span></div>
            <p className="font-body text-sm text-muted mb-8 pb-8 border-b border-border/50">
              A 90-minute deep dive into your business, followed by a personalised report showing exactly where AI can save you time and money.
            </p>
            <ul className="space-y-4 mb-8 flex-grow">
              <li className="font-body text-sm flex items-start text-primary">
                <span className="text-accent mr-3 mt-1">■</span> A full audit of your operations, workflows, and manual processes
              </li>
              <li className="font-body text-sm flex items-start text-primary">
                <span className="text-accent mr-3 mt-1">■</span> Identification of every automation opportunity with ROI estimates
              </li>
              <li className="font-body text-sm flex items-start text-primary">
                <span className="text-accent mr-3 mt-1">■</span> A prioritised roadmap — quick wins first, bigger builds later
              </li>
              <li className="font-body text-sm flex items-start text-primary">
                <span className="text-accent mr-3 mt-1">■</span> A 30-minute follow-up call to walk through your map together
              </li>
            </ul>
            <p className="font-mono text-xs text-muted mb-8 italic">This is where every engagement starts. You'll walk away with a clear picture of what's possible — whether you build with us or someone else.</p>
            <a href="#book" className="mt-auto block text-center w-full bg-accent text-white py-3 rounded-full font-mono text-xs uppercase tracking-widest hover:bg-accent/90 transition-colors font-bold">Book Discovery</a>
          </div>

          {/* Service 2 */}
          <div className="service-card flex flex-col h-full bg-surface border border-border rounded-[2rem] p-8 hover:-translate-y-2 transition-transform duration-500">
            <h3 className="font-display text-2xl font-bold mb-2">Single Automation Build</h3>
            <div className="font-mono text-xl text-primary mb-6">From $5,000</div>
            <p className="font-body text-sm text-muted mb-8 pb-8 border-b border-border/50">
              One workflow, built end-to-end. We take the highest-priority opportunity from your AI Opportunity Map and turn it into a working system.
            </p>
            <div className="grid grid-cols-2 gap-3 mb-8">
              <div className="font-mono text-xs border border-border px-3 py-2 rounded text-center text-muted">Content</div>
              <div className="font-mono text-xs border border-border px-3 py-2 rounded text-center text-muted">Lead Gen</div>
              <div className="font-mono text-xs border border-border px-3 py-2 rounded text-center text-muted">Reporting</div>
              <div className="font-mono text-xs border border-border px-3 py-2 rounded text-center text-muted">Onboarding</div>
            </div>
            <p className="font-body text-sm text-primary mb-8 flex-grow">
              Whatever's costing you the most time — we build the system that eliminates it.
            </p>
            <a href="#book" className="mt-auto block text-center w-full bg-transparent border border-border text-primary py-3 rounded-full font-mono text-xs uppercase tracking-widest hover:border-accent hover:text-accent transition-colors">Inquire</a>
          </div>

          {/* Service 3 */}
          <div className="service-card flex flex-col h-full bg-surface border border-border rounded-[2rem] p-8 hover:-translate-y-2 transition-transform duration-500">
            <h3 className="font-display text-2xl font-bold mb-2">Full Pipeline</h3>
            <div className="font-mono text-xl text-primary mb-6">From $10,000</div>
            <p className="font-body text-sm text-muted mb-8 pb-8 border-b border-border/50">
              Multiple integrated automations across your business. This is for companies that are ready to go all-in on AI operations.
            </p>
            <p className="font-body text-sm text-primary mb-8 flex-grow">
              We build, connect, and maintain the systems. You get ongoing support and a partner who understands your business — not just the technology.
            </p>
            <a href="#book" className="mt-auto block text-center w-full bg-transparent border border-border text-primary py-3 rounded-full font-mono text-xs uppercase tracking-widest hover:border-accent hover:text-accent transition-colors">Inquire</a>
          </div>

        </div>
      </div>
    </section>
  );
}
