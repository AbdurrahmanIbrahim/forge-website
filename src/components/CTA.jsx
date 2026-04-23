import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function CTA() {
  const containerRef = useRef(null);

  useEffect(() => {
    const scriptSrc = 'https://assets.calendly.com/assets/external/widget.js';
    if (!document.querySelector(`script[src="${scriptSrc}"]`)) {
      const script = document.createElement('script');
      script.src = scriptSrc;
      script.async = true;
      document.body.appendChild(script);
    }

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
    <section id="book" className="py-32 px-6 relative z-10 bg-background overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-accent/5 blur-[120px] rounded-[100%] z-0 pointer-events-none"></div>

      <div ref={containerRef} className="max-w-5xl mx-auto text-center relative z-10">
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

        <div
          className="calendly-inline-widget rounded-[2rem] overflow-hidden border border-border shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)] mx-auto"
          data-url="https://calendly.com/levity/book-content-call?hide_gdpr_banner=1"
          style={{ minWidth: '320px', height: '750px' }}
        />
      </div>
    </section>
  );
}
