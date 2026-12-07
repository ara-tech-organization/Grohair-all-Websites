"use client";

import { useEffect } from 'react';

// Wistia video component
function WistiaVideo({ videoId }) {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://fast.wistia.net/assets/external/E-v1.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return (
    <div className="relative w-full">
      <div className="wistia_responsive_padding" style={{ padding: '56.25% 0 0 0', position: 'relative' }}>
        <div className="wistia_responsive_wrapper" style={{ height: '100%', left: 0, position: 'absolute', top: 0, width: '100%' }}>
          <iframe
            src={`https://fast.wistia.net/embed/iframe/${videoId}?seo=true&videoFoam=true`}
            title="AdGrohair Clinic - Hair Regrowth Forever Video"
            allow="autoplay; fullscreen"
            allowTransparency={true}
            frameBorder="0"
            scrolling="no"
            className="wistia_embed"
            name="wistia_embed"
            allowFullScreen
            width="100%"
            height="100%"
            style={{ 
              borderRadius: '0.5rem',
              boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
            }}
          ></iframe>
        </div>
      </div>
    </div>
  );
}

// Main component
export default function HairHeroVideoSection() {
  return (
    <>
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap");
      `}</style>

      <section
        className="w-full bg-white py-12 max-[470px]:py-6 sm:py-16 lg:py-20"
        style={{ fontFamily: "'Outfit', sans-serif" }}
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-10 px-4 sm:px-6 lg:flex-row lg:items-center lg:gap-16 lg:px-8">
          {/* Left content */}
          <div className="w-full lg:w-1/2">
            <h1 className="text-3xl font-semibold leading-tight text-slate-900 sm:text-4xl lg:text-5xl">
              &quot;No Matter How You Lost Them, We Will Bring Your Hair Back&quot;
            </h1>

            <p className="mt-6 text-base leading-relaxed text-slate-700 sm:text-lg">
              Right here in Coimbatore, Advanced grohair offers proven hair loss
              solutions to help you regain your confidence. No matter the cause,
              our experienced trichologists have the expertise to bring your hair
              back. We don&apos;t believe in a one-size-fits-all approach. Our
              trichologists analyze your hair and scalp to create a customized
              treatment plan designed to achieve your desired hair goals. Advanced
              grohair hair rejuvenation solutions are powered by years of research
              and cutting-edge technology, ensuring you see the results you desire.
            </p>

            <a href="#form">
              <button className="mt-8 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-teal-700 px-8 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2">
                Book Your Consultation
                <span className="text-lg">➜</span>
              </button>
            </a>
          </div>

          {/* Right video - No background wrapper */}
          <div className="w-full lg:w-1/2">
            <WistiaVideo videoId="kzx65cjm9t" />
          </div>
        </div>
      </section>
    </>
  );
}