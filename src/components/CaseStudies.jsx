import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const caseStudies = [
  {
    title: "Bloomlip Press",
    tag: "Publishing / Content Automation",
    content: "We didn't start Forge by pitching clients. We started by solving our own problems. \n\nOur publishing company, Bloomlip Press, was drowning in manual content work — creating posts, scheduling across platforms, managing campaigns. We built an AI-powered content automation system that handles the entire pipeline: research, creation, scheduling, and publishing. \n\nThe result? $30,000 in book sales in a single month.\n\nThat system is what made us realise every business has the same problem — talented people doing work that machines should handle.",
    highlights: [
      "$30,000 in monthly revenue driven by AI content automation",
      "End-to-end automated content pipeline",
      "Zero additional headcount"
    ]
  },
  {
    title: "NYLasik",
    tag: "Healthcare / Operational Automation",
    content: "A healthcare business came to us with a problem they didn't fully understand yet. They knew things felt slow, but they couldn't pinpoint where the time was going. \n\nWe ran an audit and found over 40 hours a month — a full working week — being burned on manual processes that didn't need a human touch. We built an AI system that runs those processes end-to-end. \n\nThey got their time back. Their output went up. And nobody had to be hired or let go — the system just handled what shouldn't have been manual in the first place.",
    highlights: [
      "40+ hours/month of manual work eliminated",
      "End-to-end AI system built and deployed",
      "No additional headcount required"
    ]
  },
  {
    title: "Sonder",
    tag: "SaaS / Automation to Product",
    content: "We built an automation system for a client's business. She loved it so much that she asked us to turn it into a product. \n\nThat's how Sonder was born — a SaaS platform built on the same automation principles we use for every client. When your systems are so good that a client wants to co-found a company with you, that tells you something about the quality of the work.",
    highlights: [
      "Client automation evolved into a co-founded SaaS product",
      "Proves the systems are product-grade, not duct tape",
      "Ongoing partnership and platform development"
    ]
  }
];

export default function CaseStudies() {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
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
    <section id="work" ref={containerRef} className="py-24 px-6 relative z-10 bg-surface">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end md:justify-between gap-6 border-b border-border pb-8">
          <div>
            <h2 className="font-display font-extrabold text-4xl md:text-5xl text-primary leading-tight">What We've Built</h2>
            <p className="font-mono text-sm text-accent uppercase tracking-widest mt-4">Real systems. Real businesses. Real numbers.</p>
          </div>
        </div>

        <div className="flex flex-col gap-8 md:gap-12">
          {caseStudies.map((study, index) => (
            <div key={index} className="case-card flex flex-col lg:flex-row bg-background border border-border rounded-[2rem] overflow-hidden group hover:border-accent/30 transition-colors duration-500">
              <div className="lg:w-2/5 p-8 md:p-12 border-b lg:border-b-0 lg:border-r border-border flex flex-col justify-between relative overflow-hidden bg-surface bg-grid">
                <div className="absolute inset-0 bg-background/80 lg:bg-background/40 backdrop-blur-[2px]"></div>
                <div className="relative z-10">
                  <div className="inline-block px-3 py-1 border border-border rounded-full font-mono text-[10px] uppercase tracking-wider text-muted mb-6 bg-background">
                    {study.tag}
                  </div>
                  <h3 className="font-display text-3xl font-bold mb-4">{study.title}</h3>
                </div>
                
                <div className="relative z-10 mt-12 pt-6 border-t border-border/50">
                  <ul className="space-y-3">
                    {study.highlights.map((highlight, idx) => (
                      <li key={idx} className="font-mono text-xs flex items-start text-primary">
                        <span className="text-accent mr-3 mt-0.5">■</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              
              <div className="lg:w-3/5 p-8 md:p-12 flex flex-col justify-center">
                <div className="prose prose-invert max-w-none">
                  {study.content.split('\n\n').map((paragraph, idx) => (
                    <p key={idx} className="font-body text-base md:text-lg text-[#b0b0b0] leading-relaxed mb-6 last:mb-0">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
