import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CaseStudies from './components/CaseStudies';
import Services from './components/Services';
import About from './components/About';
import CTA from './components/CTA';
import Footer from './components/Footer';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    let ctx = gsap.context(() => {
      const sections = gsap.utils.toArray('section');
      
      sections.forEach((section, index) => {
        // Prepare sections so they can be stacked and layered safely mapping z-indexes if necessary, 
        // though standard DOM flow puts later elements on top, which is what we want.
        
        if (index === sections.length - 1) return; // Don't pin the last section
        
        const nextSection = sections[index + 1];
        
        // Pin the section when its bottom hits the bottom of the viewport
        ScrollTrigger.create({
          trigger: section,
          start: "bottom bottom",
          pin: true,
          pinSpacing: false,
        });

        // Apply will-change to optimize rendering
        gsap.set(section, { willChange: "transform, opacity" });

        // Animate scale and opacity as the next section scrolls up over it
        gsap.to(section, {
          scale: 0.92,
          opacity: 0.1,
          force3D: true, // Forces hardware acceleration
          ease: "none",
          scrollTrigger: {
            trigger: nextSection,
            start: "top bottom",
            end: "top top",
            scrub: true, // Enable smoothing by using scrub: 0.5 instead of true? Let's use scrub: true as it follows scroll exactly
          }
        });
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-background min-h-screen text-primary selection:bg-accent selection:text-white font-body relative">
      <Navbar />
      <main>
        <Hero />
        <CaseStudies />
        <Services />
        <About />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
