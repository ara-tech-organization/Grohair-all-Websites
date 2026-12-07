"use client"

import { useState, useEffect } from "react"

export function NewHeader() {
  const [scrolled, setScrolled] = useState(false)


  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Function to report conversion to Google Ads
  const gtag_report_conversion = (url?: string) => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      const callback = () => {
        if (typeof url !== 'undefined') {
          window.location.href = url;
        }
      };
      
      (window as any).gtag('event', 'conversion', {
        'send_to': 'AW-17539102170/ZM3nCKv2ypYbENrrpatB',
        'event_callback': callback
      });
    }
    return false;
  }

  // Load Google Tag Manager, conversion tracking, and Microsoft Clarity
  useEffect(() => {
    // Load gtag.js script
    const script1 = document.createElement('script');
    script1.async = true;
    script1.src = 'https://www.googletagmanager.com/gtag/js?id=AW-17597316816';
    
    // Load gtag configuration
    const script2 = document.createElement('script');
    script2.innerHTML = `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'AW-17597316816');
      
      function gtag_report_conversion(url) {
        var callback = function () {
          if (typeof(url) != 'undefined') {
            window.location = url;
          }
        };
        gtag('event', 'conversion', {
            'send_to': 'AW-17539102170/ZM3nCKv2ypYbENrrpatB',
            'event_callback': callback
        });
        return false;
      }
    `;
    
    // Load Microsoft Clarity script
    const script3 = document.createElement('script');
    script3.type = 'text/javascript';
    script3.innerHTML = `
      (function(c,l,a,r,i,t,y){
          c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
          t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
          y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
      })(window, document, "clarity", "script", "tgqid5gfax");
    `;
    
    // Add scripts to document head
    document.head.appendChild(script1);
    document.head.appendChild(script2);
    document.head.appendChild(script3);
    
    return () => {
      // Clean up scripts when component unmounts
      if (document.head.contains(script1)) {
        document.head.removeChild(script1);
      }
      if (document.head.contains(script2)) {
        document.head.removeChild(script2);
      }
      if (document.head.contains(script3)) {
        document.head.removeChild(script3);
      }
    }
  }, [])

  return (
    <>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap');
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }
        
        @keyframes shimmer {
          0% {
            background-position: -200px 0;
          }
          100% {
            background-position: calc(200px + 100%) 0;
          }
        }
        
        @keyframes pulseGlow {
          0% {
            box-shadow: 0 0 0 0 rgba(234, 38, 41, 0.4);
          }
          70% {
            box-shadow: 0 0 0 12px rgba(234, 38, 41, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(234, 38, 41, 0);
          }
        }
        
        .animate-fade-in {
          animation: fadeIn 0.3s ease-out;
        }
        
        .animate-pulse-slow {
          animation: pulse 2s ease-in-out infinite;
        }
        
        .shimmer-effect {
          background: linear-gradient(
            90deg,
            transparent,
            rgba(234, 38, 41, 0.1),
            transparent
          );
          background-size: 200px 100%;
          animation: shimmer 2s infinite;
        }
        
        .glass-morphism {
          background: rgba(30, 30, 30, 0.98);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(234, 38, 41, 0.1);
        }
        
        /* New pulse-effect button styles with enhanced responsiveness */
        .pulse-effect-btn {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 12px 24px;
          background-color: #e9262b;
          color: white !important;
          font-family: 'Outfit', sans-serif;
          font-weight: 600;
          font-size: 16px;
          text-transform: capitalize;
          border-radius: 30px;
          text-decoration: none;
          cursor: pointer;
          border: none;
          outline: none;
          overflow: hidden;
          z-index: 1;
          white-space: nowrap;
          
          animation: pulseGlow 2s infinite ease-in-out;
          transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
        }
        
        .pulse-effect-btn .phone-icon {
          transition: transform 0.3s ease;
          flex-shrink: 0;
        }
        
        .pulse-effect-btn:hover,
        .pulse-effect-btn:focus {
          color: white !important;
          animation: none;
          transform: scale(1.05);
          box-shadow: 0 10px 20px rgba(234, 38, 41, 0.2), 0 0 0 6px rgba(234, 38, 41, 0.1);
        }
        
        .pulse-effect-btn:hover .phone-icon {
          transform: rotate(15deg);
        }
        
        .pulse-effect-btn:active {
          transform: scale(0.98);
        }
        
        /* Extra small devices (phones, 320px and below) */
        @media (max-width: 320px) {
          .pulse-effect-btn {
            padding: 8px 12px;
            font-size: 12px;
            gap: 4px;
          }
          
          .pulse-effect-btn .phone-icon {
            width: 14px;
            height: 14px;
          }
        }
        
        /* Small devices (phones, 375px to 425px) */
        @media (min-width: 321px) and (max-width: 425px) {
          .pulse-effect-btn {
            padding: 10px 16px;
            font-size: 14px;
            gap: 6px;
          }
          
          .pulse-effect-btn .phone-icon {
            width: 16px;
            height: 16px;
          }
        }
        
        /* Medium devices (tablets, 426px to 767px) */
        @media (min-width: 426px) and (max-width: 767px) {
          .pulse-effect-btn {
            padding: 12px 20px;
            font-size: 15px;
            gap: 8px;
          }
          
          .pulse-effect-btn .phone-icon {
            width: 18px;
            height: 18px;
          }
        }
        
        /* Large devices (desktops, 768px to 1023px) */
        @media (min-width: 768px) and (max-width: 1023px) {
          .pulse-effect-btn {
            padding: 12px 22px; /* Reduced from 14px 28px */
            font-size: 16px; /* Reduced from 17px */
            gap: 8px; /* Reduced from 10px */
          }
          
          .pulse-effect-btn .phone-icon {
            width: 18px; /* Reduced from 20px */
            height: 18px; /* Reduced from 20px */
          }
        }
        
        /* Extra large devices (large desktops, 1024px and up) */
        @media (min-width: 1024px) and (max-width: 1399px) {
          .pulse-effect-btn {
            padding: 14px 26px; /* Reduced from 16px 32px */
            font-size: 17px; /* Reduced from 18px */
            gap: 8px; /* Reduced from 10px */
          }
          
          .pulse-effect-btn .phone-icon {
            width: 18px; /* Reduced from 20px */
            height: 18px; /* Reduced from 20px */
          }
        }
        
        /* 2XL devices (1400px and up) - Keep original size */
        @media (min-width: 1400px) {
          .pulse-effect-btn {
            padding: 14px 28px; /* Slightly reduced from 18px 36px */
            font-size: 17px; /* Reduced from 20px */
          }
          
          .pulse-effect-btn .phone-icon {
            width: 18px; /* Reduced from 20px */
            height: 18px; /* Reduced from 20px */
          }
        }
        
        /* Reduce animation on mobile for better performance */
        @media (max-width: 768px) {
          .pulse-effect-btn {
            animation: pulseGlow 3s infinite ease-in-out;
          }
        }
        
        /* Reduce animation on very small screens */
        @media (max-width: 375px) {
          .pulse-effect-btn {
            animation-duration: 4s;
          }
        }
        
        /* Header container with increased side padding */
        .header-container {
          padding-left: 1rem !important;
          padding-right: 1rem !important;
        }
        
        @media (min-width: 640px) {
          .header-container {
            padding-left: 1rem !important;
            padding-right: 1rem !important;
          }
        }
        
        @media (min-width: 768px) {
          .header-container {
            padding-left: 1rem !important;
            padding-right: 1rem !important;
          }
        }
        
        @media (min-width: 1024px) {
          .header-container {
            padding-left: 3rem !important;
            padding-right: 3rem !important;
          }
        }
        
        @media (min-width: 1280px) {
          .header-container {
            padding-left: 4rem !important;
            padding-right: 4rem !important;
          }
        }
        
        @media (min-width: 1536px) {
          .header-container {
            padding-left: 5rem !important;
            padding-right: 5rem !important;
          }
        }
        
        /* Responsive header height */
        @media (max-width: 374px) {
          .header-height {
            height: 3.5rem !important;
          }

          .logo-height {
            height: 2.5rem !important;
          }
        }

        @media (min-width: 375px) and (max-width: 425px) {
          .header-height {
            height: 4rem !important;
          }

          .logo-height {
            height: 3rem !important;
          }
        }

        @media (min-width: 426px) and (max-width: 768px) {
          .header-height {
            height: 4.5rem !important;
          }

          .logo-height {
            height: 3.5rem !important;
          }
        }

        @media (min-width: 769px) and (max-width: 1024px) {
          .header-height {
            height: 5rem !important;
          }

          .logo-height {
            height: 4rem !important;
          }
        }

        @media (min-width: 1025px) {
          .header-height {
            height: 7rem !important;
          }

          .logo-height {
            height: 6rem !important;
          }
        }
      `}</style>
    
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
          scrolled ? 'bg-[#f9fafb]' : 'bg-white'
        }`}
        style={{fontFamily: "'Outfit', sans-serif"}}
      >
        {/* Animated top border */}
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#ea2629] to-transparent shimmer-effect"></div>
        
        {/* Main header container with increased padding */}
        <div className="header-container mx-auto">
          <div className="flex items-center justify-between header-height">
            {/* Logo */}
            <div className="flex-shrink-0">
              <img  
                className="logo-height"
                src="/logo.jpg" 
                alt="Company Logo" 
              />
            </div>

            {/* CTA Buttons */}
            <div className="relative flex items-center z-10">
              {/* Call button with pulse effect */}
              <a
                href="tel:9047466900"
                onClick={() => gtag_report_conversion()}
                className="pulse-effect-btn"
              >
                <svg
                  className="phone-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
                <span className="hidden min-[426px]:inline">Call +91 9047466900</span>
                <span className="inline min-[426px]:hidden">Call Now</span>
              </a>
            </div>
          </div>
        </div>
      </header>
    </>
  )
}