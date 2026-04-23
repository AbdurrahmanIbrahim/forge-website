import { useEffect } from 'react';
import Navbar from './components/Navbar';
import VideoHero from './components/VideoHero';
import Hero from './components/Hero';
import CaseStudies from './components/CaseStudies';
import HowItWorks from './components/HowItWorks';
import Services from './components/Services';
import About from './components/About';
import FAQ from './components/FAQ';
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
        // Skip pinning the last section so the footer overlaps properly
        if (index === sections.length - 1) return; 
        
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
            scrub: true,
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
        <VideoHero />
        <Hero />
        <CaseStudies />
        <HowItWorks />
        <Services />
        <About />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
