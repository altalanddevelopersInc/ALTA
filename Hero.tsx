
import React, { useState, useEffect, useRef } from 'react';

const heroImages = [
  'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop',
  'https://image2url.com/images/1763351095225-9b1a0290-ed7d-4a30-8959-33ea5814862c.jpg',
  'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop',
  'https://image2url.com/images/1763351095225-9b1a0290-ed7d-4a30-8959-33ea5814862c.jpg',
  'https://image2url.com/images/1763546608507-c73a25d7-6cb8-4b13-85f4-5f33adbe7bcd.jpg',
  'https://image2url.com/images/1763546745995-cfa2afdf-2ee8-485c-acc6-ae7ed41e4e18.jpg',
  


];

interface HeroProps {
  onContactClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onContactClick }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [parallaxOffset, setParallaxOffset] = useState(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  const resetTimeout = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  useEffect(() => {
    // Parallax effect
    const handleScroll = () => {
      if (sectionRef.current && window.scrollY < sectionRef.current.offsetHeight) {
         setParallaxOffset(window.scrollY * 0.4);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Auto-play carousel
    resetTimeout();
    timeoutRef.current = setTimeout(
      () =>
        setCurrentIndex((prevIndex) =>
          prevIndex === heroImages.length - 1 ? 0 : prevIndex + 1
        ),
      5000 // Change image every 5 seconds
    );

    return () => {
      window.removeEventListener('scroll', handleScroll);
      resetTimeout();
    };
  }, [currentIndex]);

  const goToPrevious = () => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? heroImages.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  const goToNext = () => {
    const isLastSlide = currentIndex === heroImages.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };

  const goToSlide = (slideIndex: number) => {
    setCurrentIndex(slideIndex);
  };
  
  const handleMouseEnter = () => resetTimeout();
  const handleMouseLeave = () => {
     timeoutRef.current = setTimeout(
      () =>
        setCurrentIndex((prevIndex) =>
          prevIndex === heroImages.length - 1 ? 0 : prevIndex + 1
        ),
      5000
    );
  };

  return (
    <section 
      ref={sectionRef}
      className="relative text-white h-[60vh] md:h-[80vh] flex items-center overflow-hidden"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      role="region"
      aria-roledescription="carousel"
      aria-label="Showcase of our landmark projects"
    >
      {/* Background Image Carousel with Parallax */}
      <div 
        className="absolute inset-0 w-full h-full"
        style={{ transform: `translateY(${parallaxOffset}px)`, willChange: 'transform' }}
      >
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 w-full h-full bg-cover bg-center transition-opacity duration-1000 ease-in-out`}
            style={{ backgroundImage: `url('${image}')`, opacity: index === currentIndex ? 1 : 0 }}
            role="group"
            aria-roledescription="slide"
            aria-label={`Image ${index + 1} of ${heroImages.length}`}
            aria-hidden={index !== currentIndex}
          ></div>
        ))}
      </div>

      <div className="absolute inset-0 bg-black opacity-50"></div>
      
      <div className="container mx-auto px-6 text-center z-10 animate-fade-in-down">
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4 tracking-wide text-red-500" style={{textShadow: '1px 1px 3px rgba(255, 255, 255, 0.7)'}}>Building Tomorrow's Landmarks</h1>
        <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto text-shadow">Crafting exceptional spaces with integrity, innovation, and a commitment to quality.</p>
        <button 
          onClick={onContactClick}
          className="bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-8 rounded-full transition duration-300 ease-in-out transform hover:scale-105 shadow-lg animate-hero-button opacity-0"
        >
          Get In Touch
        </button>
      </div>

      {/* Carousel Controls */}
      <div className="absolute z-20 top-1/2 -translate-y-1/2 w-full flex justify-between px-4 md:px-8">
          <button 
              onClick={goToPrevious}
              className="bg-black/30 hover:bg-black/50 text-white p-3 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white opacity-70 hover:opacity-100 transform hover:scale-110"
              aria-label="Previous slide"
          >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
          </button>
          <button 
              onClick={goToNext}
              className="bg-black/30 hover:bg-black/50 text-white p-3 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white opacity-70 hover:opacity-100 transform hover:scale-110"
              aria-label="Next slide"
          >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
          </button>
      </div>

      {/* Dot Indicators */}
      <div className="absolute z-20 bottom-8 left-1/2 -translate-x-1/2 flex space-x-3">
          {heroImages.map((_, slideIndex) => (
              <button
                  key={slideIndex}
                  onClick={() => goToSlide(slideIndex)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${currentIndex === slideIndex ? 'bg-white scale-125' : 'bg-white/50 hover:bg-white/75'}`}
                  aria-label={`Go to slide ${slideIndex + 1}`}
                  aria-current={currentIndex === slideIndex ? 'true' : 'false'}
              ></button>
          ))}
      </div>
    </section>
  );
};

export default Hero;
