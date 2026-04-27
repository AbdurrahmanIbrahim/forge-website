import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  PenTool, Magnet, BarChart, Workflow, 
  Search, Map, Target, Phone,
  Layers, Infinity as InfinityIcon, ShieldCheck, LifeBuoy 
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Services() {
  const comp = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.set(".service-card", { willChange: "transform, opacity, box-shadow" });
      gsap.fromTo(".service-card", 
        { y: 40, opacity: 0, scale: 0.98 },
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
            <h2 className="font-display font-semibold text-4xl md:text-5xl text-primary leading-[1.15]">How We Work</h2>
            <p className="font-mono text-[12px] text-accent uppercase tracking-[0.12em] mt-4">Three ways to work with us, depending on where you are.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          
          {/* Service 1 */}
          <div className="service-card flex flex-col h-full bg-surface p-8 relative border border-border rounded-[2rem] hover:bg-[#1a1a1e] hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[0_20px_40px_-15px_rgba(255,74,28,0.15)] transition-all duration-300 z-0 hover:z-10 shadow-[inset_0_0_80px_rgba(255,74,28,0.02)]">
            <div className="font-mono text-[12px] text-accent uppercase tracking-[0.12em] mb-4">Start Here</div>
            <h3 className="font-display text-2xl font-semibold mb-2 text-primary">AI Opportunity Map</h3>
            <div className="font-mono text-xl text-primary mb-6 min-h-[3.5rem]">
              <span className="text-muted line-through mr-2">$1,500</span>$750 <span className="text-[10px] text-accent uppercase ml-1">(launch pricing)</span>
            </div>
            <p className="font-body text-sm text-muted mb-8 pb-8 border-b border-border/50 leading-[1.6] min-h-[6.5rem]">
              A 90-minute deep dive into your business, followed by a personalized report showing exactly where AI can save you time and money.
            </p>
            
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="icon-premium-scan flex flex-col items-center gap-2 p-3 border border-border/50 rounded-xl bg-background">
                <Search className="w-5 h-5 text-accent stroke-[1.5px] svg-data-path svg-glow-pulse" />
                <span className="font-mono text-[10px] text-muted relative z-20">Audit</span>
              </div>
              <div className="icon-premium-scan flex flex-col items-center gap-2 p-3 border border-border/50 rounded-xl bg-background">
                <Target className="w-5 h-5 text-accent stroke-[1.5px] svg-data-path svg-glow-pulse" />
                <span className="font-mono text-[10px] text-muted relative z-20">Identify</span>
              </div>
              <div className="icon-premium-scan flex flex-col items-center gap-2 p-3 border border-border/50 rounded-xl bg-background">
                <Map className="w-5 h-5 text-accent stroke-[1.5px] svg-data-path svg-glow-pulse" />
                <span className="font-mono text-[10px] text-muted relative z-20">Roadmap</span>
              </div>
              <div className="icon-premium-scan flex flex-col items-center gap-2 p-3 border border-border/50 rounded-xl bg-background">
                <Phone className="w-5 h-5 text-accent stroke-[1.5px] svg-data-path svg-glow-pulse" />
                <span className="font-mono text-[10px] text-muted relative z-20">Review</span>
              </div>
            </div>

            <ul className="space-y-4 mb-8 flex-grow">
              <li className="font-body text-sm flex items-start text-primary leading-[1.6]">
                <span className="text-accent mr-3 mt-1">■</span> A full audit of your operations
              </li>
              <li className="font-body text-sm flex items-start text-primary leading-[1.6]">
                <span className="text-accent mr-3 mt-1">■</span> Identification of every automation opportunity
              </li>
              <li className="font-body text-sm flex items-start text-primary leading-[1.6]">
                <span className="text-accent mr-3 mt-1">■</span> A prioritized action roadmap
              </li>
            </ul>
            <p className="font-mono text-[11px] text-muted mb-8 leading-[1.6]">This is where every engagement starts. You'll walk away with a clear picture of what's possible.</p>
            <a href="#book" className="mt-auto block text-center w-full bg-accent text-primary py-3 rounded-full font-mono text-[11px] uppercase tracking-[0.12em] hover:bg-[#ff5a30] transition-colors font-semibold">Book Discovery</a>
          </div>

          {/* Service 2 */}
          <div className="service-card flex flex-col h-full bg-surface p-8 relative border border-border rounded-[2rem] hover:bg-[#1a1a1e] hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[0_20px_40px_-15px_rgba(255,74,28,0.15)] transition-all duration-300 z-0 hover:z-10">
            <div className="font-mono text-[12px] text-transparent uppercase tracking-[0.12em] mb-4 select-none">.</div>
            <h3 className="font-display text-2xl font-semibold mb-2 text-primary">Single Automation Build</h3>
            <div className="font-mono text-xl text-primary mb-6 min-h-[3.5rem]">
              <span className="text-muted line-through mr-2 text-sm">From $10,000</span><br className="block sm:hidden" />From $5,000 <span className="text-[10px] text-accent uppercase ml-1">(launch pricing)</span>
            </div>
            <p className="font-body text-sm text-muted mb-8 pb-8 border-b border-border/50 leading-[1.6] min-h-[6.5rem]">
              One workflow, built end-to-end. We take the highest-priority opportunity from your AI Opportunity Map and turn it into a working system.
            </p>
            
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="icon-premium-scan flex flex-col items-center gap-2 p-3 border border-border/50 rounded-xl bg-background">
                <PenTool className="w-5 h-5 text-accent stroke-[1.5px] svg-data-path svg-glow-pulse" style={{ animationDelay: '0.2s' }} />
                <span className="font-mono text-[10px] text-muted relative z-20">Content</span>
              </div>
              <div className="icon-premium-scan flex flex-col items-center gap-2 p-3 border border-border/50 rounded-xl bg-background" style={{ animationDelay: '0.4s' }}>
                <Magnet className="w-5 h-5 text-accent stroke-[1.5px] svg-data-path svg-glow-pulse" style={{ animationDelay: '0.6s' }} />
                <span className="font-mono text-[10px] text-muted relative z-20">Lead Gen</span>
              </div>
              <div className="icon-premium-scan flex flex-col items-center gap-2 p-3 border border-border/50 rounded-xl bg-background" style={{ animationDelay: '0.6s' }}>
                <BarChart className="w-5 h-5 text-accent stroke-[1.5px] svg-data-path svg-glow-pulse" style={{ animationDelay: '0.8s' }} />
                <span className="font-mono text-[10px] text-muted relative z-20">Reporting</span>
              </div>
              <div className="icon-premium-scan flex flex-col items-center gap-2 p-3 border border-border/50 rounded-xl bg-background" style={{ animationDelay: '0.8s' }}>
                <Workflow className="w-5 h-5 text-accent stroke-[1.5px] svg-data-path svg-glow-pulse" style={{ animationDelay: '1.0s' }} />
                <span className="font-mono text-[10px] text-muted relative z-20">Onboarding</span>
              </div>
            </div>

            <p className="font-body text-sm text-primary mb-8 flex-grow leading-[1.6]">
              Whatever's costing you the most time — we build the system that eliminates it. Production grade architecture.
            </p>
            <a href="#book" className="mt-auto block text-center w-full bg-transparent border border-border text-primary py-3 rounded-full font-mono text-[11px] uppercase tracking-[0.12em] hover:border-accent hover:text-accent transition-colors">Inquire</a>
          </div>

          {/* Service 3 */}
          <div className="service-card flex flex-col h-full bg-surface p-8 relative border border-border rounded-[2rem] hover:bg-[#1a1a1e] hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[0_20px_40px_-15px_rgba(255,74,28,0.15)] transition-all duration-300 z-0 hover:z-10">
            <div className="font-mono text-[12px] text-transparent uppercase tracking-[0.12em] mb-4 select-none">.</div>
            <h3 className="font-display text-2xl font-semibold mb-2 text-primary">Full Pipeline</h3>
            <div className="font-mono text-xl text-primary mb-6 min-h-[3.5rem]">
              <span className="text-muted line-through mr-2 text-sm">From $20,000</span><br className="block sm:hidden" />From $10,000 <span className="text-[10px] text-accent uppercase ml-1">(launch pricing)</span>
            </div>
            <p className="font-body text-sm text-muted mb-8 pb-8 border-b border-border/50 leading-[1.6] min-h-[6.5rem]">
              Multiple integrated automations across your business. This is for companies that are ready to go all-in on AI operations.
            </p>
            
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="icon-premium-scan flex flex-col items-center gap-2 p-3 border border-border/50 rounded-xl bg-background" style={{ animationDelay: '0.1s' }}>
                <Layers className="w-5 h-5 text-accent stroke-[1.5px] svg-data-path svg-glow-pulse" style={{ animationDelay: '0.3s' }} />
                <span className="font-mono text-[10px] text-muted relative z-20">Integration</span>
              </div>
              <div className="icon-premium-scan flex flex-col items-center gap-2 p-3 border border-border/50 rounded-xl bg-background" style={{ animationDelay: '0.3s' }}>
                <InfinityIcon className="w-5 h-5 text-accent stroke-[1.5px] svg-data-path svg-glow-pulse" style={{ animationDelay: '0.5s' }} />
                <span className="font-mono text-[10px] text-muted relative z-20">Continuity</span>
              </div>
              <div className="icon-premium-scan flex flex-col items-center gap-2 p-3 border border-border/50 rounded-xl bg-background" style={{ animationDelay: '0.5s' }}>
                <ShieldCheck className="w-5 h-5 text-accent stroke-[1.5px] svg-data-path svg-glow-pulse" style={{ animationDelay: '0.7s' }} />
                <span className="font-mono text-[10px] text-muted relative z-20">Reliability</span>
              </div>
              <div className="icon-premium-scan flex flex-col items-center gap-2 p-3 border border-border/50 rounded-xl bg-background" style={{ animationDelay: '0.7s' }}>
                <LifeBuoy className="w-5 h-5 text-accent stroke-[1.5px] svg-data-path svg-glow-pulse" style={{ animationDelay: '0.9s' }} />
                <span className="font-mono text-[10px] text-muted relative z-20">Support</span>
              </div>
            </div>

            <p className="font-body text-sm text-primary mb-8 flex-grow leading-[1.6]">
              We build, connect, and maintain the systems. You get ongoing support and a partner who understands your business.
            </p>
            <a href="#book" className="mt-auto block text-center w-full bg-transparent border border-border text-primary py-3 rounded-full font-mono text-[11px] uppercase tracking-[0.12em] hover:border-accent hover:text-accent transition-colors">Inquire</a>
          </div>

        </div>
      </div>
    </section>
  );
}
