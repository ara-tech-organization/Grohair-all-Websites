"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';

type GetInTouchModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

type FormData = {
  name: string;
  phone: string;
  email: string;
  concern: string;
};

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

export default function GetInTouchModal({ isOpen, onClose }: GetInTouchModalProps) {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    phone: '',
    email: '',
    concern: 'Oxygen Laser Therapy'
  });
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const router = useRouter();

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name.trim()) {
      setErrorMessage('Please enter your name');
      return;
    }
    
    if (!formData.phone.trim()) {
      setErrorMessage('Please enter your phone number');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          source: 'website-leads'
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Failed to submit form');
      }

      if (result.success) {
        setStatus('success');
        // Reset form on success
        setFormData({
          name: '',
          phone: '',
          email: '',
          concern: 'Oxygen Laser Therapy'
        });
        
        // Show success message briefly, then redirect to thank you page
        setTimeout(() => {
          onClose();
          setStatus('idle');
          // Redirect to thank you page
          router.push('/thank-you');
        }, 500); // Reduced from 3000 to 1500ms for faster redirect
      } else {
        setStatus('error');
        setErrorMessage(result.message || 'Something went wrong');
      }
    } catch (error) {
      setStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'Failed to submit form');
      console.error('Form submission error:', error);
    }
  };

  return (
    <>
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap");
      `}</style>

      <div
        className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 p-4 sm:p-6"
        style={{ fontFamily: "'Outfit', sans-serif" }}
      >
        {/* Click outside to close */}
        <div className="absolute inset-0" onClick={onClose} />

        {/* Popup Card */}
        <div
          className="relative w-full max-w-xl bg-white border-[3px] border-[#e9262b] rounded-[28px] shadow-xl px-4 sm:px-8 lg:px-10 py-8 sm:py-10 lg:py-12 z-10 max-h-[90vh] overflow-y-auto"
        >
          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            className="absolute top-3 right-4 text-2xl leading-none text-gray-400 hover:text-gray-600"
            aria-label="Close"
          >
            &times;
          </button>

          {/* Heading */}
          <div className="text-center mb-6 sm:mb-8">
            <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-bold text-[#222831] leading-tight">
              Get In Touch
            </h2>
            <p className="mt-3 text-xs sm:text-sm lg:text-base text-[#555555]">
              Schedule your appointment with our expert team
            </p>
          </div>

          {/* Success Message */}
          {status === 'success' && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-center">
              <p className="text-green-700 font-semibold">
                Thank you! Your consultation has been booked successfully.
              </p>
              <p className="text-green-600 text-sm mt-1">
                Redirecting to thank you page...
              </p>
            </div>
          )}

          {/* Error Message */}
          {status === 'error' && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-700 font-semibold">{errorMessage}</p>
              <p className="text-red-600 text-sm mt-1">
                Please try again or contact us directly.
              </p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
            <input
              type="text"
              name="name"
              placeholder="Full Name *"
              value={formData.name}
              onChange={handleChange}
              required
              disabled={status === 'submitting' || status === 'success'}
              className="w-full h-[48px] sm:h-[56px] border border-[#d4d4d4] rounded-none px-3 sm:px-4 text-sm sm:text-base outline-none focus:border-[#222831] disabled:opacity-50"
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number *"
              value={formData.phone}
              onChange={handleChange}
              required
              disabled={status === 'submitting' || status === 'success'}
              className="w-full h-[48px] sm:h-[56px] border border-[#d4d4d4] rounded-none px-3 sm:px-4 text-sm sm:text-base outline-none focus:border-[#222831] disabled:opacity-50"
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              disabled={status === 'submitting' || status === 'success'}
              className="w-full h-[48px] sm:h-[56px] border border-[#d4d4d4] rounded-none px-3 sm:px-4 text-sm sm:text-base outline-none focus:border-[#222831] disabled:opacity-50"
            />

            <select
              name="concern"
              value={formData.concern}
              onChange={handleChange}
              disabled={status === 'submitting' || status === 'success'}
              className="w-full h-[48px] sm:h-[56px] border border-[#111111] rounded-[6px] px-3 sm:px-4 text-sm sm:text-base outline-none bg-white cursor-pointer disabled:opacity-50"
            >
              <option value="Oxygen Laser Therapy">Oxygen Laser Therapy</option>
              <option value="Cosmetic Hair System">Cosmetic Hair System</option>
              <option value="Mesotherapy">Mesotherapy</option>
              <option value="Hair Transplantation">Hair Transplantation</option>
              <option value="Hair Loss">Hair Loss</option>
              <option value="Baldness">Baldness</option>
              <option value="Hair Thinning">Hair Thinning</option>
              <option value="Alopecia Areata">Alopecia Areata</option>
              <option value="Receding Hairline">Receding Hairline</option>
              <option value="Genetic Hair Loss">Genetic Hair Loss</option>
              <option value="GFC">GFC</option>
              <option value="Hair Stimulation therapy">Hair Stimulation therapy</option>
            </select>

            {/* Validation error */}
            {errorMessage && status === 'idle' && (
              <p className="text-red-600 text-sm text-center">{errorMessage}</p>
            )}

            {/* Button with outer pill */}
            <div className="flex justify-center pt-2">
              <div className="inline-flex items-center justify-center rounded-full bg-[#e5f3ea] px-1.5 sm:px-2 py-1.5 sm:py-2">
                <button
                  type="submit"
                  disabled={status === 'submitting' || status === 'success'}
                  className="px-8 sm:px-10 cursor-pointer lg:px-12 py-2.5 sm:py-3 lg:py-3.5 rounded-full bg-[#e9262b] text-white text-sm sm:text-base lg:text-lg font-semibold shadow-md hover:bg-[#d81c21] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {status === 'submitting' ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Processing...
                    </span>
                  ) : status === 'success' ? (
                    'Success! Redirecting...'
                  ) : (
                    'Book My Consultation'
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}