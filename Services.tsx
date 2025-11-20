import React, { useRef } from 'react';
import useIntersectionObserver from './hooks/useIntersectionObserver';

interface Service {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const services: Service[] = [
  {
    id: 1,
    title: 'Real Estate Development',
    description: 'Comprehensive development services from land acquisition and planning to construction and project completion.',
    icon: <svg className="w-12 h-12 text-[#6b0000] transition-all duration-300 ease-in-out group-hover:scale-110 group-hover:-[rotate:15deg] group-hover:text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V10a2 2 0 00-2-2h-3a2 2 0 00-2 2v11m-4-11V3a2 2 0 00-2-2H7a2 2 0 00-2 2v18m14 0H5"></path></svg>
  },
  {
    id: 2,
    title: 'Construction Management',
    description: 'Expert oversight of all construction phases to ensure projects are delivered on time, within budget, and to the highest quality standards.',
    icon: <svg className="w-12 h-12 text-[#6b0000] transition-all duration-300 ease-in-out group-hover:scale-110 group-hover:-[rotate:15deg] group-hover:text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path></svg>
  },
  {
    id: 3,
    title: 'Property Management',
    description: 'Professional management services to maintain and enhance the value of your properties, ensuring optimal performance and tenant satisfaction.',
    icon: <svg className="w-12 h-12 text-[#6b0000] transition-all duration-300 ease-in-out group-hover:scale-110 group-hover:-[rotate:15deg] group-hover:text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
  },
];

const ServiceCard: React.FC<{ service: Service; index: number }> = ({ service, index }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const isVisible = useIntersectionObserver(cardRef, { threshold: 0.2, triggerOnce: true });

  return (
    <div
      ref={cardRef}
      className={`bg-white p-6 md:p-8 rounded-lg shadow-lg text-center group transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl border-b-4 border-transparent hover:border-red-500 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
      style={{ animationDelay: `${index * 150}ms` }}
    >
      <div className="flex justify-center mb-6">
        <div className={`${isVisible ? 'animate-icon-zoom-in' : 'opacity-0'}`} style={{ animationDelay: `${index * 150 + 200}ms` }}>
          {service.icon}
        </div>
      </div>
      <h3 className={`text-xl font-bold text-gray-800 mb-2 ${isVisible ? 'animate-content-fade-in' : 'opacity-0'}`} style={{ animationDelay: `${index * 150 + 400}ms` }}>{service.title}</h3>
      <p className={`text-gray-600 ${isVisible ? 'animate-content-fade-in' : 'opacity-0'}`} style={{ animationDelay: `${index * 150 + 500}ms` }}>{service.description}</p>
    </div>
  );
};

const Services: React.FC = () => {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const isVisible = useIntersectionObserver(titleRef, { threshold: 0.2, triggerOnce: true });

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 ref={titleRef} className={`text-3xl md:text-4xl font-bold text-gray-800 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>Our Services</h2>
          <p className="text-lg text-gray-600 mt-2">Expertise Across the Board</p>
          <div className="w-24 h-1 bg-[#6b0000] mx-auto mt-4"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;