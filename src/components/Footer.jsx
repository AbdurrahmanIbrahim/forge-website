export default function Footer() {
  return (
    <footer className="bg-[#0B0B0D] pt-24 pb-12 px-6 rounded-t-[3rem] border-t border-border mt-0 relative z-20 overflow-hidden">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
        
        {/* Brand & Newsletter */}
        <div className="col-span-1 md:col-span-5">
          <div className="font-display text-4xl font-semibold tracking-tight flex items-center mb-6">
            <span className="text-accent">F</span>
            <span className="text-primary">orge</span>
          </div>
          <p className="font-body text-muted max-w-sm leading-[1.6] mb-8">
            We find where your business is wasting time and money. Then we build AI systems to fix it.
          </p>

          <form className="max-w-sm rounded-xl overflow-hidden border border-border flex focus-within:border-accent/50 transition-colors">
            <input 
              type="email" 
              placeholder="Get 1 AI automation tip every Sunday" 
              className="bg-surface/50 text-sm text-primary px-4 py-3 w-full focus:outline-none font-body placeholder:text-muted/70"
            />
            <button type="button" className="bg-surface px-4 py-3 text-accent font-mono text-[10px] uppercase tracking-widest hover:bg-surface/80">
              Subscribe
            </button>
          </form>
        </div>
        
        <div className="col-span-1 md:col-span-1"></div>

        {/* Navigation */}
        <div className="col-span-1 md:col-span-3">
          <h4 className="font-mono text-[11px] uppercase tracking-[0.12em] text-primary mb-6">Navigation</h4>
          <ul className="space-y-4 font-body text-muted text-sm">
            <li><a href="#work" className="hover:text-accent transition-colors">Case Studies</a></li>
            <li><a href="#services" className="hover:text-accent transition-colors">Services</a></li>
            <li><a href="#about" className="hover:text-accent transition-colors">About Us</a></li>
            <li><a href="#book" className="hover:text-accent transition-colors">Book Call</a></li>
          </ul>
        </div>
        
        {/* Contact & Socials */}
        <div className="col-span-1 md:col-span-3">
          <h4 className="font-mono text-[11px] uppercase tracking-[0.12em] text-primary mb-6">Connect</h4>
          <ul className="space-y-4 font-body text-muted text-sm">
            <li><a href="#" className="hover:text-accent transition-colors">hello@letforge.com</a></li>
            <li><a href="#" className="hover:text-accent transition-colors">LinkedIn</a></li>
            <li><a href="#" className="hover:text-accent transition-colors">Twitter (X)</a></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-6xl mx-auto border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-mono text-[10px] uppercase tracking-widest text-muted">© 2026 Forge. All rights reserved.</p>
        
        <p className="font-body text-xs text-muted text-center italic">
          Built with n8n, Claude, and too much coffee.
        </p>

        <div className="inline-flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse"></span>
          <span className="font-mono text-[10px] uppercase tracking-widest text-muted">All Systems Active</span>
        </div>
      </div>
    </footer>
  );
}
