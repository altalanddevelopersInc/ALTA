
import React, { useState, useRef, useEffect } from 'react';
import useIntersectionObserver from '../hooks/useIntersectionObserver';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState('');
  const titleRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const isVisible = useIntersectionObserver(titleRef, { threshold: 0.2, triggerOnce: true });

  useEffect(() => {
    if (Object.keys(formErrors).length > 0 && formRef.current) {
      const firstErrorField = Object.keys(formErrors)[0] as keyof FormErrors;
      const fieldElement = formRef.current.querySelector(`[name=${firstErrorField}]`) as HTMLInputElement | HTMLTextAreaElement;
      fieldElement?.focus();
    }
  }, [formErrors]);

  const validate = (): FormErrors => {
    const errors: FormErrors = {};
    if (!formData.name.trim()) {
      errors.name = 'Your name is required.';
    }
    if (!formData.email.trim()) {
      errors.email = 'Your email is required.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) {
      errors.subject = 'A subject is required.';
    }
    if (!formData.message.trim()) {
      errors.message = 'A message is required.';
    }
    return errors;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (formErrors[name as keyof FormErrors]) {
        setFormErrors(prev => {
            const newErrors = { ...prev };
            delete newErrors[name as keyof FormErrors];
            return newErrors;
        });
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setApiError('');
    const validationErrors = validate();
    setFormErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }
    
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    const isSuccess = true; 
    setIsSubmitting(false);
    if (isSuccess) {
      setSubmitted(true);
    } else {
      setApiError('Something went wrong. Please try again later.');
    }
  };
  
  const FormContent = () => (
    <form ref={formRef} onSubmit={handleSubmit} noValidate aria-describedby={apiError ? 'form-api-error' : undefined} aria-label="Contact form">
      {Object.keys(formErrors).length > 0 && (
          <div role="alert" className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-md mb-6">
              <p className="font-bold">Please fix the errors below:</p>
              <ul className="list-disc list-inside mt-2">
                  {Object.values(formErrors).map((error, index) => <li key={index}>{error}</li>)}
              </ul>
          </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 mb-2">
          <div className="mb-4">
              <label htmlFor="name" className="block text-gray-700 font-medium mb-2">Your Name</label>
              <input 
                type="text" 
                id="name" 
                name="name" 
                aria-label="Your Name"
                className={`w-full border-gray-300 rounded-md shadow-sm focus:border-red-500 focus:ring-2 focus:ring-red-500/50 transition ${formErrors.name ? 'border-red-500' : ''}`} 
                required 
                aria-required="true" 
                disabled={isSubmitting} 
                value={formData.name}
                onChange={handleChange}
                aria-invalid={!!formErrors.name}
                aria-describedby={formErrors.name ? 'name-error' : undefined}
              />
              {formErrors.name && <p id="name-error" className="text-red-600 text-sm mt-1" role="alert">{formErrors.name}</p>}
          </div>
          <div className="mb-4">
              <label htmlFor="email" className="block text-gray-700 font-medium mb-2">Your Email</label>
              <input 
                type="email" 
                id="email" 
                name="email" 
                aria-label="Your Email Address"
                className={`w-full border-gray-300 rounded-md shadow-sm focus:border-red-500 focus:ring-2 focus:ring-red-500/50 transition ${formErrors.email ? 'border-red-500' : ''}`} 
                required 
                aria-required="true" 
                disabled={isSubmitting} 
                value={formData.email}
                onChange={handleChange}
                aria-invalid={!!formErrors.email}
                aria-describedby={formErrors.email ? 'email-error' : undefined}
              />
              {formErrors.email && <p id="email-error" className="text-red-600 text-sm mt-1" role="alert">{formErrors.email}</p>}
          </div>
      </div>
      <div className="mb-4">
          <label htmlFor="subject" className="block text-gray-700 font-medium mb-2">Subject</label>
          <input 
            type="text" 
            id="subject" 
            name="subject" 
            aria-label="Subject of your message"
            className={`w-full border-gray-300 rounded-md shadow-sm focus:border-red-500 focus:ring-2 focus:ring-red-500/50 transition ${formErrors.subject ? 'border-red-500' : ''}`} 
            required 
            aria-required="true" 
            disabled={isSubmitting}
            value={formData.subject}
            onChange={handleChange}
            aria-invalid={!!formErrors.subject}
            aria-describedby={formErrors.subject ? 'subject-error' : undefined}
          />
          {formErrors.subject && <p id="subject-error" className="text-red-600 text-sm mt-1" role="alert">{formErrors.subject}</p>}
      </div>
      <div className="mb-6">
          <label htmlFor="message" className="block text-gray-700 font-medium mb-2">Message</label>
          <textarea 
            id="message" 
            name="message" 
            aria-label="Your Message"
            rows={5} 
            className={`w-full border-gray-300 rounded-md shadow-sm focus:border-red-500 focus:ring-2 focus:ring-red-500/50 transition ${formErrors.message ? 'border-red-500' : ''}`} 
            required 
            aria-required="true" 
            disabled={isSubmitting}
            value={formData.message}
            onChange={handleChange}
            aria-invalid={!!formErrors.message}
            aria-describedby={formErrors.message ? 'message-error' : undefined}
          ></textarea>
          {formErrors.message && <p id="message-error" className="text-red-600 text-sm mt-1" role="alert">{formErrors.message}</p>}
      </div>
      {apiError && <p id="form-api-error" className="text-red-600 text-center mb-4" role="alert">{apiError}</p>}
      <div className="text-center">
          <button 
            type="submit"
            disabled={isSubmitting}
            className="bg-[#6b0000] hover:bg-[#861212] text-white font-bold py-3 px-8 rounded-full transition-all duration-300 ease-in-out transform hover:scale-105 shadow-lg disabled:bg-gray-400 disabled:scale-100 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#6b0000]"
          >
            {isSubmitting ? 'Sending...' : 'Send Message'}
          </button>
      </div>
    </form>
  );

  const SuccessMessage = () => (
    <div className="text-center p-8" role="status" aria-live="polite">
      <div className="flex justify-center mb-4">
        <svg className="w-16 h-16 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
      </div>
      <h3 className="text-2xl font-bold text-gray-800 mb-4">Thank You!</h3>
      <p className="text-gray-600">Your message has been sent successfully. We will get back to you shortly.</p>
    </div>
  );

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 ref={titleRef} className={`text-3xl md:text-4xl font-bold text-gray-800 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>Get In Touch</h2>
          <p className="text-lg text-gray-600 mt-2">Have a project in mind or want to learn more about our services? Let's talk.</p>
          <div className="w-24 h-1 bg-[#6b0000] mx-auto mt-4"></div>
        </div>
        <div className="max-w-4xl mx-auto">
            <div className="bg-gray-50 rounded-lg shadow-xl p-8 border border-gray-200">
                {submitted ? <SuccessMessage /> : <FormContent />}
            </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
