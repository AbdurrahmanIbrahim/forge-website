export default function Footer() {
  return (
    <footer className="bg-[#050505] pt-24 pb-12 px-6 rounded-t-[4rem] border-t border-border mt-12 relative z-20">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-2">
          <div className="font-display text-4xl font-extrabold tracking-tight flex items-center mb-6">
            <span className="text-accent">F</span>
            <span className="text-primary">orge</span>
          </div>
          <p className="font-body text-muted max-w-sm">
            We find where your business is wasting time and money. Then we build AI systems to fix it.
          </p>
        </div>
        
        <div>
          <h4 className="font-mono text-xs uppercase tracking-widest text-primary mb-6">Navigation</h4>
          <ul className="space-y-4 font-body text-muted">
            <li><a href="#work" className="hover:text-accent transition-colors">Case Studies</a></li>
            <li><a href="#services" className="hover:text-accent transition-colors">Services</a></li>
            <li><a href="#about" className="hover:text-accent transition-colors">About Us</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-mono text-xs uppercase tracking-widest text-primary mb-6">Legal</h4>
          <ul className="space-y-4 font-body text-muted">
            <li><a href="#" className="hover:text-accent transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-accent transition-colors">Terms of Service</a></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-6xl mx-auto border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-mono text-[10px] uppercase tracking-widest text-muted">© {new Date().getFullYear()} Forge Consultancy. All rights reserved.</p>
        <div className="inline-flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
          <span className="font-mono text-[10px] uppercase tracking-widest text-muted">All Systems Active</span>
        </div>
      </div>
    </footer>
  );
}
