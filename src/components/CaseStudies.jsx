import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check } from 'lucide-react';
import { FloatingBackgroundGrid } from './AnimatedIcons';

gsap.registerPlugin(ScrollTrigger);

export default function CaseStudies() {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.set(".case-card", { willChange: "transform, opacity" });
      gsap.fromTo(".case-card", 
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.2,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
          }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="work" ref={containerRef} className="py-24 px-6 relative z-10 bg-background overflow-hidden">
      <FloatingBackgroundGrid />
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="mb-16 md:mb-24 border-b border-border pb-8 text-center md:text-left">
          <h2 className="font-display font-semibold text-4xl md:text-5xl text-primary leading-[1.15]">What We've Built</h2>
          <p className="font-mono text-[12px] text-accent uppercase tracking-[0.12em] mt-4">Real systems. Real businesses. Real numbers.</p>
        </div>

        <div className="flex flex-col gap-8 md:gap-12">
          
          {/* Case Study 1 */}
          <div className="case-card bg-surface border border-border rounded-[2rem] p-8 md:p-12 hover:border-accent/30 transition-colors duration-500">
            <div className="inline-block mb-6 font-mono text-[12px] uppercase tracking-[0.12em] text-accent">
              CASE STUDY 01 // Publishing / Content Automation
            </div>
            <h3 className="font-display text-4xl font-semibold mb-6 text-primary">BloomLit Press</h3>
            
            <div className="prose prose-invert max-w-none space-y-4 font-body text-base md:text-lg text-[#b0b0b0] leading-[1.6]">
              <p>We didn't start Forge by pitching clients. We started by solving our own problems.</p>
              <p>Our publishing company, BloomLit Press, was drowning in manual content work — creating posts, scheduling across platforms, managing campaigns. We built an AI-powered content automation system that handles the entire pipeline: research, creation, scheduling, and publishing.</p>
              <p className="text-primary font-medium">The result? $30,000 in book sales in a single month.</p>
              <p>That system is what made us realise every business has the same problem — talented people doing work that machines should handle.</p>
            </div>
            
            <div className="border-t border-border/50 pt-8 mt-8">
              <h4 className="font-mono text-[11px] uppercase tracking-[0.12em] text-primary mb-6">Result Highlights</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-accent stroke-[3px]" />
                  </div>
                  <span className="font-body text-sm text-primary leading-[1.6]">$30,000 in monthly revenue driven by AI content automation</span>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-accent stroke-[3px]" />
                  </div>
                  <span className="font-body text-sm text-primary leading-[1.6]">End-to-end automated content pipeline</span>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-accent stroke-[3px]" />
                  </div>
                  <span className="font-body text-sm text-primary leading-[1.6]">Zero additional headcount</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Case Study 2 */}
          <div className="case-card bg-surface border border-border rounded-[2rem] p-8 md:p-12 hover:border-accent/30 transition-colors duration-500">
            <div className="inline-block mb-6 font-mono text-[12px] uppercase tracking-[0.12em] text-accent">
              CASE STUDY 02 // Healthcare / Operational Automation
            </div>
            <h3 className="font-display text-4xl font-semibold mb-6 text-primary">NYLasik</h3>
            
            <div className="prose prose-invert max-w-none space-y-4 font-body text-base md:text-lg text-[#b0b0b0] leading-[1.6]">
              <p>A healthcare business came to us with a problem they didn't fully understand yet. They knew things felt slow, but they couldn't pinpoint where the time was going.</p>
              <p>We ran an audit and found over 40 hours a month — a full working week — being burned on manual processes that didn't need a human touch. We built an AI system that runs those processes end-to-end.</p>
              <p>They got their time back. Their output went up. And nobody had to be hired or let go — the system just handled what shouldn't have been manual in the first place.</p>
            </div>
            
            <div className="border-t border-border/50 pt-8 mt-8">
              <h4 className="font-mono text-[11px] uppercase tracking-[0.12em] text-primary mb-6">Result Highlights</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-accent stroke-[3px]" />
                  </div>
                  <span className="font-body text-sm text-primary leading-[1.6]">40+ hours/month of manual work eliminated</span>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-accent stroke-[3px]" />
                  </div>
                  <span className="font-body text-sm text-primary leading-[1.6]">End-to-end AI system built and deployed</span>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-accent stroke-[3px]" />
                  </div>
                  <span className="font-body text-sm text-primary leading-[1.6]">No additional headcount required</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Case Study 3 */}
          <div className="case-card bg-surface border border-border rounded-[2rem] p-8 md:p-12 hover:border-accent/30 transition-colors duration-500">
            <div className="inline-block mb-6 font-mono text-[12px] uppercase tracking-[0.12em] text-accent">
              CASE STUDY 03 // SaaS / Automation to Product
            </div>
            <h3 className="font-display text-4xl font-semibold mb-6 text-primary">Sonder</h3>
            
            <div className="prose prose-invert max-w-none space-y-4 font-body text-base md:text-lg text-[#b0b0b0] leading-[1.6]">
              <p>We built an automation system for a client's business. She loved it so much that she asked us to turn it into a product.</p>
              <p>That's how Sonder was born — a SaaS platform built on the same automation principles we use for every client. When your systems are so good that a client wants to co-found a company with you, that tells you something about the quality of the work.</p>
            </div>
            
            <div className="border-t border-border/50 pt-8 mt-8">
              <h4 className="font-mono text-[11px] uppercase tracking-[0.12em] text-primary mb-6">Result Highlights</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-accent stroke-[3px]" />
                  </div>
                  <span className="font-body text-sm text-primary leading-[1.6]">Client automation evolved into a co-founded SaaS product</span>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-accent stroke-[3px]" />
                  </div>
                  <span className="font-body text-sm text-primary leading-[1.6]">Proves the systems are product-grade, not duct tape</span>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-accent stroke-[3px]" />
                  </div>
                  <span className="font-body text-sm text-primary leading-[1.6]">Ongoing partnership and platform development</span>
                </li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
