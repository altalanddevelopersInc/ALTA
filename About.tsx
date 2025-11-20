
import React, { useRef } from 'react';
import useIntersectionObserver from '../hooks/useIntersectionObserver';

interface CorePillar {
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface Milestone {
  year: string;
  title: string;
  description: string;
}

const About: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isVisible = useIntersectionObserver(sectionRef, { threshold: 0.1, triggerOnce: true });

  const aboutImageUrl = 'https://image2url.com/images/1763351095225-9b1a0290-ed7d-4a30-8959-33ea5814862c.jpg';

  const pillars: CorePillar[] = [
    {
      title: "Our Mission",
      description: "To build not just structures, but thriving communities. We focus on sustainable practices and innovative design to enhance quality of life for all.",
      icon: (
        <svg className="w-12 h-12 text-[#6b0000]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      )
    },
    {
        title: "Our Vision",
        description: "To be the catalyst for urban transformation in the Philippines, creating landmarks that inspire and endure for generations to come.",
        icon: (
            <svg className="w-12 h-12 text-[#6b0000]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
        )
    },
    {
        title: "Our Values",
        description: "Trust, integrity, and passion are our cornerstones. These values guide every decision, ensuring we deliver excellence in every project.",
        icon: (
            <svg className="w-12 h-12 text-[#6b0000]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
        )
    }
  ];

  const milestones: Milestone[] = [
    {
      year: "1995",
      title: "Foundation",
      description: "Established as the construction arm of the DALTA Group, laying the groundwork for construction excellence."
    },
    {
      year: "2005",
      title: "First Landmark",
      description: "Completion of the Tamayo Tower, setting a new standard for medical and corporate facilities in Las Piñas."
    },
    {
      year: "2012",
      title: "Community Expansion",
      description: "Launch of our first major residential subdivision, focusing on family-centric living spaces and green environments."
    },
    {
      year: "2018",
      title: "Sustainability Drive",
      description: "Adopted green building standards across all new developments to ensure environmental responsibility."
    },
    {
      year: "2023",
      title: "Industry Recognition",
      description: "Awarded 'Developer of the Year' by the Regional Real Estate Association for our commitment to quality."
    }
  ];

  return (
    <section ref={sectionRef} className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        
        {/* Introduction Section */}
        <div className={`text-center mb-16 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">About Altaland Developers Inc.</h2>
          <p className="text-lg text-gray-600 mt-2">Building Dreams, Creating Realities</p>
          <div className="w-24 h-1 bg-[#6b0000] mx-auto mt-4"></div>
        </div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 md:gap-16 items-center mb-24">
            <div 
              className={`text-lg text-gray-600 leading-relaxed text-center md:text-left transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: '200ms' }}
            >
                <p className="mb-6">
                Altaland Developers Inc. is the construction and real estate arm of the DALTA Group of Companies. The company is duly registered with the Securities & Exchange Commission (SEC) and with Philippine Contractors Accreditation Board (PCAB).
                </p>
                <p>
                With a team of experienced professionals, we strive to exceed expectations and set new standards in the real estate industry. We believe that every structure we build is a testament to our unwavering commitment to quality and innovation.
                We are a Real Estate and Construction Group envision to be a leading construction company and developer in providing the basic needs of the Filipino with utmost integrity, competence and loyalty for the glory of God.

                It aims to be a construction company and developer producing quality products and providing efficient services, catering to the DALTA Group of Companies and to the Filipino people.

                To achieve these goal, Real Estate Development and Construction Group will respond effectively to the need of our clients; enhance competence through manpower and systems development using updated, sound and scientific standards; do business in accordance to the law and with utmost professionalism; commit and use innovative, pro-active and cost effective measures in the delivery of our products and services; and gain financial viability as a separate business unit, through self-sufficiency and company growth
                </p>
            </div>
            <div 
              className={`transition-all duration-700 ease-out ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
              style={{ transitionDelay: '400ms' }}
            >
                <div className="relative rounded-lg overflow-hidden shadow-2xl group">
                    <img 
                        src={aboutImageUrl} 
                        alt="Modern corporate building representing Altaland's development projects"
                        className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
            </div>
        </div>

        {/* Pillars of Excellence (Mission, Vision, Values) */}
        <div className="mb-24">
            <div className={`text-center mb-12 transition-all duration-700 ease-out ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ transitionDelay: '500ms' }}>
                <h3 className="text-2xl font-bold text-gray-800">Our Pillars of Excellence</h3>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {pillars.map((pillar, index) => (
                    <div 
                        key={index}
                        className={`bg-gray-50 p-8 rounded-xl shadow-md hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 border-b-4 border-[#6b0000] ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                        style={{ transitionDelay: `${600 + (index * 150)}ms` }}
                    >
                        <div className="flex justify-center mb-6 bg-white w-20 h-20 mx-auto rounded-full items-center shadow-sm">
                            {pillar.icon}
                        </div>
                        <h4 className="text-xl font-bold text-gray-800 text-center mb-4">{pillar.title}</h4>
                        <p className="text-gray-600 text-center leading-relaxed">
                            {pillar.description}
                        </p>
                    </div>
                ))}
            </div>
        </div>

        {/* Company Journey / Timeline */}
        <div className="max-w-4xl mx-auto">
            <div className={`text-center mb-16 transition-all duration-700 ease-out ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ transitionDelay: '800ms' }}>
                <h3 className="text-2xl md:text-3xl font-bold text-gray-800">Our Journey</h3>
                <p className="text-gray-600 mt-2">Key Milestones in Our History</p>
            </div>

            <div className="relative">
                {/* Vertical Line */}
                <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 md:-translate-x-1/2 transform origin-top"></div>

                {milestones.map((milestone, index) => (
                    <div 
                        key={index} 
                        className={`relative flex items-center mb-12 md:justify-between ${index % 2 === 0 ? 'md:flex-row-reverse' : ''} group`}
                    >
                        {/* Spacer for Desktop Alternating Layout */}
                        <div className="hidden md:block w-5/12"></div>
                        
                        {/* Timeline Dot */}
                        <div className={`absolute left-8 md:left-1/2 -translate-x-1/2 w-5 h-5 bg-[#6b0000] rounded-full border-4 border-white shadow-lg z-10 transition-transform duration-300 group-hover:scale-150 ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ transitionDelay: `${1000 + (index * 100)}ms` }}></div>
                        
                        {/* Content Card */}
                        <div 
                            className={`w-full pl-20 md:pl-0 md:w-5/12 ${index % 2 === 0 ? 'md:text-right md:pr-8' : 'md:text-left md:pl-8'} transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-x-0' : index % 2 === 0 ? 'opacity-0 translate-x-10' : 'opacity-0 -translate-x-10'}`}
                            style={{ transitionDelay: `${1000 + (index * 150)}ms` }}
                        >
                            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-100 relative">
                                {/* Mobile Arrow */}
                                <div className="absolute top-6 -left-2 w-4 h-4 bg-white transform rotate-45 border-l border-b border-gray-100 md:hidden"></div>
                                
                                <span className="inline-block px-3 py-1 bg-red-50 text-[#6b0000] font-bold rounded-full text-sm mb-2 border border-red-100">{milestone.year}</span>
                                <h4 className="text-lg font-bold text-gray-800 mb-2">{milestone.title}</h4>
                                <p className="text-gray-600 text-sm leading-relaxed">{milestone.description}</p>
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

export default About;
