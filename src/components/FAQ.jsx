import { useState } from 'react';

const faqs = [
  {
    q: "What's the turnaround time?",
    a: "Our AI Opportunity Maps are typically delivered within 5 days of the initial discovery call. Complete single pipeline builds usually take between 3-5 weeks depending on the complexity of the integrations involved."
  },
  {
    q: "Do I need technical knowledge to work with you?",
    a: "Not at all. We handle the entirely of the architecture, build, and deployment. Our goal is to hand you an invisible engine that just works, requiring zero coding or technical maintenance from your team."
  },
  {
    q: "What tools do you build with?",
    a: "We are platform agnostic and equally comfortable working within your existing tech stack. When we pick the tools ourselves, we prefer production-grade, highly scalable stacks — typically a mix of n8n, Make, Python, custom APIs, Claude, OpenAI, and Supabase, heavily relying on resilient webhook architectures."
  },
  {
    q: "What happens after the automation is built?",
    a: "We train you and your team on how to interact with the system if required. For Full Pipeline clients, we enter a support retainer where we maintain the architecture and perform infinite-loop optimizations."
  },
  {
    q: "Can you integrate with my existing stack?",
    a: "Yes. If it has an API, webhooks, or allows SQL/database queries, we can hook into it. If it doesn't, we can usually build a custom headless browser integration to bridge the gap."
  },
  {
    q: "What if it doesn't work?",
    a: "We don't take on projects unless we know we can deliver a clear ROI. If a system fails to perform to the specifications outlined in our build agreement, we re-architect it until it does."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="pt-24 pb-48 px-6 relative z-10 bg-background border-t border-border overflow-hidden">
      {/* Subtle Background Glow for Glass Effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 blur-[150px] rounded-full z-0 pointer-events-none"></div>
      
      <div className="max-w-3xl mx-auto relative z-10">
        <h2 className="font-display font-semibold text-3xl md:text-4xl text-primary leading-[1.15] mb-12 text-center">Frequently Asked Questions</h2>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="border border-white/5 rounded-2xl bg-[#141418]/60 backdrop-blur-xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-colors hover:border-accent/30 hover:bg-[#141418]/80"
            >
              <button 
                onClick={() => toggleFaq(index)}
                className="w-full text-left px-8 py-6 flex items-center justify-between focus:outline-none"
              >
                <span className="font-display font-semibold text-primary pr-8">{faq.q}</span>
                <span className={`text-accent font-mono text-xl transition-transform duration-300 ${openIndex === index ? 'rotate-45' : ''}`}>+</span>
              </button>
              
              <div 
                className={`px-8 overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-64 pb-6 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <p className="font-body text-muted leading-[1.6] text-sm md:text-base border-t border-border pt-4">
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
