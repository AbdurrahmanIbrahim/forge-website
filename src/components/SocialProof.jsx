export default function SocialProof() {
  return (
    <section className="py-12 border-b border-border bg-background relative z-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8 opacity-80">
        <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-muted whitespace-nowrap">
          Trusted by founders building with AI
        </p>
        <div className="flex items-center gap-8 md:gap-16 opacity-50 grayscale">
          {/* Abstract placeholder SVGs for logos */}
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary hover:text-accent transition-colors"><circle cx="12" cy="12" r="10"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/><path d="M2 12h20"/></svg>
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary hover:text-accent transition-colors"><polygon points="12 2 2 22 22 22"/></svg>
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary hover:text-accent transition-colors"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary hover:text-accent transition-colors"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/></svg>
        </div>
      </div>
    </section>
  );
}
