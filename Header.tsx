
import React, { useState, useEffect } from 'react';

interface HeaderProps {
    onAboutClick: () => void;
    onProjectsClick: () => void;
    onServicesClick: () => void;
    onTestimonialsClick: () => void;
    onCareersClick: () => void;
    onContactClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onAboutClick, onProjectsClick, onServicesClick, onTestimonialsClick, onCareersClick, onContactClick }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('');
    
    // Effect to lock body scroll when mobile menu is open
    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = ''; // Cleanup on component unmount
        };
    }, [isMenuOpen]);

    const navLinks = [
        { label: 'About', handler: onAboutClick, id: 'about' },
        { label: 'Projects', handler: onProjectsClick, id: 'projects' },
        { label: 'Services', handler: onServicesClick, id: 'services' },
        { label: 'Testimonials', handler: onTestimonialsClick, id: 'testimonials' },
        { label: 'Careers', handler: onCareersClick, id: 'careers' },
        { label: 'Contact', handler: onContactClick, id: 'contact' },
    ];

    // Intersection Observer for active section tracking
    useEffect(() => {
        const observerOptions = {
            root: null,
            rootMargin: '-80px 0px -50% 0px', // Trigger when section is near the top/middle
            threshold: 0
        };

        const observerCallback: IntersectionObserverCallback = (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setActiveSection(entry.target.id);
                }
            });
        };

        const observer = new IntersectionObserver(observerCallback, observerOptions);

        navLinks.forEach(link => {
            const element = document.getElementById(link.id);
            if (element) observer.observe(element);
        });

        return () => observer.disconnect();
    }, []);
    
    const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setActiveSection('');
        setIsMenuOpen(false); // Close menu if open
    };

    const MenuIcon: React.FC = () => (
        <div className="relative w-6 h-6 flex justify-center items-center" aria-hidden="true">
            <span className={`block absolute w-6 h-0.5 bg-current transform transition duration-300 ease-in-out ${isMenuOpen ? 'rotate-45' : '-translate-y-1.5'}`}></span>
            <span className={`block absolute w-6 h-0.5 bg-current transition duration-300 ease-in-out ${isMenuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`block absolute w-6 h-0.5 bg-current transform transition duration-300 ease-in-out ${isMenuOpen ? '-rotate-45' : 'translate-y-1.5'}`}></span>
        </div>
    );

    return (
        <header className="bg-white/90 backdrop-blur-lg shadow-sm sticky top-0 z-50 border-b border-gray-200/75">
            <div className="container mx-auto px-6 py-3 flex justify-between items-center">
                <a href="#" onClick={handleLogoClick} aria-label="Altaland Developers Inc. Home page" className="transition-transform duration-300 ease-in-out hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#6b0000] rounded-md p-1">
                    <img src="https://image2url.com/images/1763351501093-dadb56ff-e17c-4419-b604-1516e0101aca.jpg" alt="Altaland Developers Inc. Logo" className="h-10 w-auto" />
                </a>
                <nav aria-label="Main navigation" className="hidden md:flex items-center space-x-2">
                    {navLinks.map(link => (
                         <button 
                            key={link.label} 
                            onClick={link.handler} 
                            className={`transform transition-all duration-300 font-medium px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#6b0000] ${
                                activeSection === link.id 
                                ? 'text-[#6b0000] bg-red-50 shadow-sm scale-105' 
                                : 'text-gray-600 hover:text-[#6b0000] hover:bg-red-50/50 hover:-translate-y-px'
                            }`}
                        >
                            {link.label}
                        </button>
                    ))}
                </nav>
                <div className="md:hidden">
                    <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-600 hover:text-[#6b0000] p-2 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#6b0000] rounded-md" aria-controls="mobile-menu" aria-expanded={isMenuOpen} aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}>
                        <MenuIcon />
                    </button>
                </div>
            </div>
            <div 
                id="mobile-menu" 
                className={`md:hidden bg-white border-t absolute top-full left-0 w-full transition-all duration-300 ease-in-out ${isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'}`}
            >
                <nav aria-label="Main navigation" className="flex flex-col items-center space-y-1 py-4">
                    {navLinks.map(link => (
                        <button 
                            key={link.label} 
                            onClick={() => { link.handler(); setIsMenuOpen(false); }} 
                            className={`transition-colors duration-300 font-medium py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#6b0000] w-full text-lg ${
                                activeSection === link.id
                                ? 'text-[#6b0000] bg-red-50'
                                : 'text-gray-600 hover:text-[#6b0000] hover:bg-red-50/50'
                            }`}
                        >
                            {link.label}
                        </button>
                    ))}
                </nav>
            </div>
        </header>
    );
};

export default Header;
