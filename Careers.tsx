
import React, { useRef, useState, useEffect, useCallback } from 'react';
import useIntersectionObserver from '../hooks/useIntersectionObserver';

interface JobOpening {
  id: number;
  title: string;
  location: string;
  description: string;
}

const jobOpenings: JobOpening[] = [
  {
    id: 1,
    title: 'Project Manager',
    location: 'Las Piñas, Philippines',
    description: 'Lead our next landmark project from conception to completion. Requires 5+ years of experience in construction management.',
  },
  {
    id: 2,
    title: 'Civil Engineer',
    location: 'Las Piñas, Philippines',
    description: 'Join our engineering team to design and oversee the construction of innovative and sustainable structures.',
  },
  {
    id: 3,
    title: 'Electrical Engineer',
    location:  'Las Piñas, Philippines',
    description: 'Develop and execute marketing strategies to showcase our projects and brand to a wider audience.',
  },
];

const careerImages = [
  'https://image2url.com/images/1763351095225-9b1a0290-ed7d-4a30-8959-33ea5814862c.jpg',
  'https://image2url.com/images/1763546608507-c73a25d7-6cb8-4b13-85f4-5f33adbe7bcd.jpg',
  'https://image2url.com/images/1763546745995-cfa2afdf-2ee8-485c-acc6-ae7ed41e4e18.jpg',
];

const Careers: React.FC<{ onContactClick: () => void }> = ({ onContactClick }) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isVisible = useIntersectionObserver(sectionRef, { threshold: 0.1, triggerOnce: true });
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % careerImages.length);
    }, 4000);
  }, []);

  const stopTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
  };

  useEffect(() => {
    startTimer();
    return () => stopTimer();
  }, [startTimer]);

  const handleManualNavigation = (index: number) => {
    stopTimer();
    setCurrentImageIndex(index);
    startTimer();
  };

  const nextSlide = () => {
    const nextIndex = (currentImageIndex + 1) % careerImages.length;
    handleManualNavigation(nextIndex);
  };

  const prevSlide = () => {
    const prevIndex = currentImageIndex === 0 ? careerImages.length - 1 : currentImageIndex - 1;
    handleManualNavigation(prevIndex);
  };

  return (
    <section ref={sectionRef} className="py-24 bg-gray-50 overflow-hidden" aria-labelledby="careers-title">
      <div className="container mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 id="careers-title" className="text-3xl md:text-4xl font-bold text-gray-800">Join Our Team</h2>
          <p className="text-lg text-gray-600 mt-2">Shape the future with Altaland Developers Inc.</p>
          <div className="w-24 h-1 bg-[#6b0000] mx-auto mt-4"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto mb-20">
          <div className={`transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '200ms' }}>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Culture</h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              At Altaland, we foster a collaborative and innovative environment where every team member's contribution is valued. We are committed to professional growth, sustainable practices, and building a legacy of excellence.
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li>Commitment to quality and integrity.</li>
              <li>Opportunities for continuous learning and development.</li>
              <li>A diverse and inclusive workplace.</li>
              <li>Focus on teamwork and mutual respect.</li>
            </ul>
          </div>
          
          {/* Auto-play Gallery */}
          <div 
            className={`relative h-[300px] md:h-[400px] w-full rounded-lg shadow-2xl overflow-hidden group transition-all duration-700 ease-out ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`} 
            style={{ transitionDelay: '400ms' }}
          >
            {careerImages.map((img, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentImageIndex ? 'opacity-100' : 'opacity-0'}`}
              >
                <img 
                  src={img} 
                  alt={`Altaland culture - ${index === 0 ? 'Office Team' : index === 1 ? 'Site Meeting' : 'Collaboration'}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/10"></div>
              </div>
            ))}
            
            {/* Navigation Arrows */}
            <button 
                onClick={prevSlide}
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white"
                aria-label="Previous image"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
            </button>
            <button 
                onClick={nextSlide}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white"
                aria-label="Next image"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
            </button>

            {/* Indicators */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2 z-10">
              {careerImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => handleManualNavigation(index)}
                  className={`h-2 rounded-full transition-all duration-300 shadow-sm ${index === currentImageIndex ? 'bg-white w-6' : 'bg-white/50 w-2 hover:bg-white/80'}`}
                  aria-label={`View image ${index + 1}`}
                  aria-current={index === currentImageIndex}
                />
              ))}
            </div>
          </div>
        </div>

        <div className={`transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '600ms' }}>
          <h3 className="text-2xl md:text-3xl font-bold text-gray-800 text-center mb-12">Current Openings</h3>
          <div className="max-w-4xl mx-auto space-y-6">
            {jobOpenings.map((job, index) => (
              <div key={job.id} className={`bg-white p-6 rounded-lg shadow-md border-l-4 border-[#6b0000] transform transition-all duration-500 hover:shadow-xl hover:-translate-y-1 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`} style={{ transitionDelay: `${600 + (index + 1) * 150}ms` }}>
                <div className="flex flex-col sm:flex-row justify-between sm:items-center">
                  <div>
                    <h4 className="text-xl font-bold text-gray-800">{job.title}</h4>
                    <p className="text-gray-500 mt-1">{job.location}</p>
                    <p className="text-gray-600 mt-3 max-w-2xl">{job.description}</p>
                  </div>
                  <div className="mt-4 sm:mt-0 sm:ml-4 flex-shrink-0">
                    <button
                      onClick={onContactClick}
                      className={`bg-[#6b0000] hover:bg-[#861212] text-white font-bold py-2 px-6 rounded-full shadow-md transition-all duration-500 ease-out transform hover:scale-105 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                      style={{ transitionDelay: `${800 + (index + 1) * 150}ms` }}
                    >
                      Apply Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Careers;
