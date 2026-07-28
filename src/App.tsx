import { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import ROICalculator from "./components/ROICalculator";
import AIAuditTool from "./components/AIAuditTool";
import Process from "./components/Process";
import Testimonials from "./components/Testimonials";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";

export default function App() {
  const [activeSection, setActiveSection] = useState("hero");

  // Smooth scroll helper
  const handleScrollTo = (sectionId: string) => {
    const targetElement = document.getElementById(sectionId);
    if (targetElement) {
      // Offset slightly to account for the sticky header height (~65px)
      const offset = 70;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = targetElement.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
      setActiveSection(sectionId);
    }
  };

  // Setup intersection observer to highlight navbar items dynamically on scroll
  useEffect(() => {
    const sections = [
      "hero",
      "services",
      "roi-calculator",
      "ai-audit",
      "process",
      "testimonials",
      "contact",
    ];

    const observerOptions = {
      root: null,
      rootMargin: "-25% 0px -55% 0px", // focus on middle area of screen
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      sections.forEach((id) => {
        const element = document.getElementById(id);
        if (element) {
          observer.unobserve(element);
        }
      });
    };
  }, []);

  return (
    <div id="app-root" className="min-h-screen bg-slate-50 flex flex-col selection:bg-blue-600 selection:text-white">
      {/* 1. Header Navigation */}
      <Header onScrollTo={handleScrollTo} activeSection={activeSection} />

      {/* Main Sections */}
      <main className="flex-grow">
        {/* 2. Hero Section */}
        <Hero onScrollTo={handleScrollTo} />

        {/* 3. Services Grid */}
        <Services onScrollTo={handleScrollTo} />

        {/* 4. ROI Budget Calculator */}
        <ROICalculator />

        {/* 5. AI Marketing Auditor */}
        <AIAuditTool />

        {/* 6. Step Optimization Process */}
        <Process />

        {/* 7. Testimonials & FAQs */}
        <Testimonials />

        {/* 8. Contact Form & Map details */}
        <ContactForm />
      </main>

      {/* 9. Footer and Credentials */}
      <Footer onScrollTo={handleScrollTo} />
    </div>
  );
}
