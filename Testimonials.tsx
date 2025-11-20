
import React, { useState, useRef, useEffect } from 'react';
import useIntersectionObserver from '../hooks/useIntersectionObserver';

interface Testimonial {
  id: number;
  quote: string;
  author: string;
  title: string;
  avatar: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    quote: `We would like to share with you our services and mission to serve our community and country in general. The DALTA group of Companies has created a reputable niche in various fields of education, healthcare, real estate and land development, 
            food and agriculture, insurance and manpower services. I believe that we have fulfilled our mission but much has to be done. More is expected from us in improving our various institutions and businesses.`,
    author: 'DR./ BGEN. ANTONIO L. TAMAYO',
    title: 'Chairman & CEO, DALTA Group',
    avatar: 'https://image2url.com/images/1763377220771-2cf258a7-2482-443c-8d1b-a89bcee89251.jpg',
    rating: 5
  },
  {
   id: 2,
    quote: `The Altaland team transformed our vision into a stunning reality. Their professionalism and innovative approach to sustainable design have set a new benchmark in the industry. We couldn't be happier.`,
    author: 'AR. Anna Guia B. Delos Reyes',
    title: 'President, Altaland Developers Inc.',
    avatar: 'https://image2url.com/images/1763368870024-a43b5665-1d66-45b6-9130-ee358223f2d2.jpg',
    rating: 5
  },
  {
    id: 3,
    quote: `KUPAL SI ARIEL`,
    author: 'Nerf Gold',
    title: 'System Administrator, Altaland Developers Inc.',
    avatar: 'https://image2url.com/images/1763545987560-177cadfa-9f6d-419e-8309-c1d48fda7952.jpg',
    rating: 5
  }  
];

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isVisible = useIntersectionObserver(sectionRef, { threshold: 0.2, triggerOnce: true });
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const resetTimeout = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  useEffect(() => {
    resetTimeout();
    timeoutRef.current = setTimeout(
      () =>
        setCurrentIndex((prevIndex) =>
          prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
        ),
      6000 
    );

    return () => {
      resetTimeout();
    };
  }, [currentIndex]);


  const goToPrevious = () => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? testimonials.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  const goToNext = () => {
    const isLastSlide = currentIndex === testimonials.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };
  
  const goToSlide = (slideIndex: number) => {
    setCurrentIndex(slideIndex);
  };

  return (
    <section ref={sectionRef} className="py-24 bg-gradient-to-b from-gray-50 to-white overflow-hidden relative">
       {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
           <div className="absolute -top-24 -left-24 w-96 h-96 bg-red-50 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>
           <div className="absolute top-1/2 -right-24 w-72 h-72 bg-gray-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className={`text-3xl md:text-4xl font-bold text-gray-800 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>Voices of Success</h2>
          <p className="text-lg text-gray-600 mt-2">Our Foundation of Excellence</p>
          <div className="w-24 h-1 bg-[#6b0000] mx-auto mt-4 rounded-full"></div>
        </div>
        
        <div className={`max-w-5xl mx-auto relative transition-all duration-700 ease-out ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`} style={{transitionDelay: '200ms'}}>
          
          {/* Large Quote Icon Background */}
          <div className="absolute top-0 left-4 md:left-10 text-9xl text-gray-100 font-serif leading-none -translate-y-10 select-none">“</div>

          <div className="overflow-hidden relative min-h-[550px] md:min-h-[350px] bg-white rounded-2xl shadow-xl border border-gray-100">
            {testimonials.map((testimonial, index) => (
               <div 
                 key={testimonial.id} 
                 className={`absolute inset-0 flex flex-col justify-center items-center p-8 md:p-12 transition-all duration-700 ease-in-out transform ${
                    index === currentIndex ? 'opacity-100 translate-x-0' : index < currentIndex ? 'opacity-0 -translate-x-full' : 'opacity-0 translate-x-full'
                 }`}
               >
                  {/* Stars */}
                  <div className="flex space-x-1 mb-6 text-yellow-400">
                      {[...Array(testimonial.rating)].map((_, i) => (
                          <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                      ))}
                  </div>

                  <blockquote className="text-xl md:text-2xl text-gray-700 font-serif italic text-center mb-8 leading-relaxed max-w-3xl">
                    "{testimonial.quote}"
                  </blockquote>
                  
                  <div className="flex items-center space-x-4 animate-fade-in">
                      <img 
                        className="w-16 h-16 rounded-full object-cover shadow-md border-2 border-gray-100" 
                        src={testimonial.avatar} 
                        alt={`Portrait of ${testimonial.author}`} 
                        loading="lazy" 
                      />
                      <div className="text-left">
                          <h4 className="font-bold text-lg text-gray-900">{testimonial.author}</h4>
                          <p className="text-sm text-[#6b0000] font-medium uppercase tracking-wide">{testimonial.title}</p>
                      </div>
                  </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button 
            onClick={goToPrevious} 
            className="absolute top-1/2 -left-4 md:-left-6 -translate-y-1/2 bg-white text-gray-800 p-3 rounded-full shadow-lg hover:bg-gray-50 hover:scale-110 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#6b0000] z-20"
            aria-label="Previous testimonial"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
          </button>
          <button 
            onClick={goToNext} 
            className="absolute top-1/2 -right-4 md:-right-6 -translate-y-1/2 bg-white text-gray-800 p-3 rounded-full shadow-lg hover:bg-gray-50 hover:scale-110 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#6b0000] z-20" 
            aria-label="Next testimonial"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
        
        {/* Dot Indicators */}
        <div className="flex justify-center mt-10 space-x-3">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-2 rounded-full transition-all duration-300 ${currentIndex === index ? 'bg-[#6b0000] w-8' : 'bg-gray-300 w-2 hover:bg-gray-400'}`}
              aria-label={`Go to testimonial ${index + 1}`}
              aria-current={currentIndex === index ? 'true' : 'false'}
            ></button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
