
import React, { useRef } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Services from './Services';
import Testimonials from './components/Testimonials';
import Careers from './components/Careers';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import BackToTopButton from './components/BackToTopButton';

const App: React.FC = () => {
  const aboutRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const testimonialsRef = useRef<HTMLDivElement>(null);
  const careersRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  const scrollTo = (ref: React.RefObject<HTMLDivElement>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-white min-h-screen font-sans">
      <Header
        onAboutClick={() => scrollTo(aboutRef)}
        onProjectsClick={() => scrollTo(projectsRef)}
        onServicesClick={() => scrollTo(servicesRef)}
        onTestimonialsClick={() => scrollTo(testimonialsRef)}
        onCareersClick={() => scrollTo(careersRef)}
        onContactClick={() => scrollTo(contactRef)}
      />
      <main id="main-content">
        <Hero onContactClick={() => scrollTo(contactRef)} />
        <div ref={aboutRef} id="about" className="scroll-mt-20">
          <About />
        </div>
        <div ref={projectsRef} id="projects" className="scroll-mt-20">
          <Projects />
        </div>
        <div ref={servicesRef} id="services" className="scroll-mt-20">
          <Services />
        </div>
        <div ref={testimonialsRef} id="testimonials" className="scroll-mt-20">
          <Testimonials />
        </div>
        <div ref={careersRef} id="careers" className="scroll-mt-20">
          <Careers onContactClick={() => scrollTo(contactRef)} />
        </div>
        <div ref={contactRef} id="contact" className="scroll-mt-20">
          <ContactForm />
        </div>
      </main>
      <Footer
        onAboutClick={() => scrollTo(aboutRef)}
        onProjectsClick={() => scrollTo(projectsRef)}
        onServicesClick={() => scrollTo(servicesRef)}
        onTestimonialsClick={() => scrollTo(testimonialsRef)}
        onCareersClick={() => scrollTo(careersRef)}
        onContactClick={() => scrollTo(contactRef)}
      />
      <BackToTopButton />
    </div>
  );
};

export default App;
