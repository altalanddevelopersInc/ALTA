
import React from 'react';

interface FooterProps {
    onAboutClick: () => void;
    onProjectsClick: () => void;
    onServicesClick: () => void;
    onTestimonialsClick: () => void;
    onCareersClick: () => void;
    onContactClick: () => void;
}

const Footer: React.FC<FooterProps> = ({ onAboutClick, onProjectsClick, onServicesClick, onTestimonialsClick, onCareersClick, onContactClick }) => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-center md:text-left">
          <div>
            <h3 className="text-lg font-bold mb-4">ALTALAND DEVELOPERS INC.</h3>
            <p className="text-gray-300">
              Building the future, one project at a time. Our commitment to quality and innovation sets us apart.
            </p>
          </div>
           <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <nav className="space-y-2">
              <p><button onClick={onAboutClick} className="text-gray-300 hover:text-white transition-colors focus:outline-none focus:underline">About</button></p>
              <p><button onClick={onProjectsClick} className="text-gray-300 hover:text-white transition-colors focus:outline-none focus:underline">Projects</button></p>
              <p><button onClick={onServicesClick} className="text-gray-300 hover:text-white transition-colors focus:outline-none focus:underline">Services</button></p>
              <p><button onClick={onTestimonialsClick} className="text-gray-300 hover:text-white transition-colors focus:outline-none focus:underline">Testimonials</button></p>
              <p><button onClick={onCareersClick} className="text-gray-300 hover:text-white transition-colors focus:outline-none focus:underline">Careers</button></p>
              <p><button onClick={onContactClick} className="text-gray-300 hover:text-white transition-colors focus:outline-none focus:underline">Contact</button></p>
              <p><button onClick={() => {}} className="text-gray-300 hover:text-white transition-colors focus:outline-none focus:underline" aria-label="Privacy Policy (Placeholder)">Privacy Policy</button></p>
            </nav>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">Contact Us</h3>
            <address className="not-italic text-gray-300 space-y-2">
              <p>3rd floor, Tamayo Tower, Perpetual Help Medical Center, Alabang-Zapote Rd., Pamplona III, Las Piñas City, Philippines</p>
              <p>Email: <a href="mailto:efrencguintojr.altaland@outlook.ph" className="hover:text-white transition-colors">efrencguintojr.altaland@outlook.ph</a></p>
              <p>Tel No: <a href="tel:88748515" className="hover:text-white transition-colors">8 874 8515 loc. 622</a></p>
            </address>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">Follow Us</h3>
            <div className="flex justify-center md:justify-start space-x-4">
              <a href="https://www.facebook.com/profile.php?id=100077711139481&sk=about" target="_blank" rel="noopener noreferrer" aria-label="Follow us on Facebook" className="text-gray-300 hover:text-white transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white rounded-md"><svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg></a>
              <a href="https://www.instagram.com/altalanddevelopersinc/" target="_blank" rel="noopener noreferrer" aria-label="Follow us on Instagram" className="text-gray-300 hover:text-white transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white rounded-md"><svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.024.06 1.378.06 3.808s-.012 2.784-.06 3.808c-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.024.048-1.378.06-3.808.06s-2.784-.012-3.808-.06c-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.048-1.024-.06-1.378-.06-3.808s.012-2.784.06-3.808c.049-1.064.218 1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 016.345 2.525c.636-.247 1.363-.416 2.427-.465C9.792 2.013 10.146 2 12.315 2zM12 7.167a4.833 4.833 0 100 9.666 4.833 4.833 0 000-9.666zM12 15a3 3 0 110-6 3 3 0 010 6zm4.833-7.5a1.167 1.167 0 100 2.333 1.167 1.167 0 000-2.333z" clipRule="evenodd" /></svg></a>
              <a href="https://www.linkedin.com/company/altaland-developers-inc/" target="_blank" rel="noopener noreferrer" aria-label="Follow us on LinkedIn" className="text-gray-300 hover:text-white transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white rounded-md"><svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg></a>
              <a href="#" target="_blank" rel="noopener noreferrer" aria-label="Follow us on Twitter" className="text-gray-300 hover:text-white transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white rounded-md"><svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.931L18.901 1.153zM17.61 20.644h2.039L6.486 3.24H4.298l13.312 17.404z"/></svg></a>
              <a href="#" target="_blank" rel="noopener noreferrer" aria-label="Follow us on YouTube" className="text-gray-300 hover:text-white transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white rounded-md"><svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M21.582,6.186c-0.23-0.86-0.908-1.538-1.768-1.768C18.267,4,12,4,12,4S5.733,4,4.186,4.418 c-0.86,0.23-1.538,0.908-1.768,1.768C2,7.733,2,12,2,12s0,4.267,0.418,5.814c0.23,0.86,0.908,1.538,1.768,1.768 C5.733,20,12,20,12,20s6.267,0,7.814-0.418c0.861-0.23,1.538-0.908,1.768-1.768C22,16.267,22,12,22,12S22,7.733,21.582,6.186z M10,15.464V8.536L16,12L10,15.464z"/></svg></a>
            </div>
          </div>
        </div>
        <div className="mt-16 border-t border-gray-700 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Altaland Developers Inc. All rights reserved.-NerfG</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
