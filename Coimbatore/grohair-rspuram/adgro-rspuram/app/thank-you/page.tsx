"use client";

import GrohairFooter from "@/components/newfooter";
import { ThankHeader } from "@/components/thankheader";
import Link from "next/link";
import type { SVGProps } from "react";
import { useEffect } from "react";

function BigCheckIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={`h-16 w-16 ${props.className ?? ""}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="24" cy="24" r="20" />
      <path d="M16 25.5 21.5 31 33 18" />
    </svg>
  );
}

declare global {
  interface Window {
    dataLayer: any[];
    gtag: (...args: any[]) => void;
  }
}

export default function ThankYouPage() {
  useEffect(() => {
    // Function to track RS Puram conversion
    const trackRSConversion = () => {
      if (typeof window !== 'undefined') {
        // Initialize dataLayer if it doesn't exist
        window.dataLayer = window.dataLayer || [];
        
        // Push RS Puram conversion event to dataLayer
        window.dataLayer.push({
          'event': 'conversion',
          'send_to': 'AW-17784202842/iB6ZCNT0is0bENrMlaBC'
        });
        
        // Also use gtag if available
        if (typeof window.gtag === 'function') {
          window.gtag('event', 'conversion', {
            'send_to': 'AW-17784202842/iB6ZCNT0is0bENrMlaBC'
          });
        }
      }
    };

    // Track conversion immediately
    trackRSConversion();

    // Also track on window load in case gtag loads after component mount
    window.addEventListener('load', trackRSConversion);
    
    return () => {
      window.removeEventListener('load', trackRSConversion);
    };
  }, []);

  return (
    <>
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&display=swap");
      `}</style>
      <ThankHeader />
      <main
        className="min-h-screen w-full mt-20 max-[470px]:mt-14 bg-[#f3f8f7] px-4 py-10 text-[#2b2829] sm:px-6 lg:px-8"
        style={{ fontFamily: "'Outfit', sans-serif" }}
      >
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          {/* Icon */}
          <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-white shadow-md">
            <BigCheckIcon className="text-[#16a596]" />
          </div>

          {/* Heading */}
          <h1 className="text-3xl font-semibold sm:text-4xl lg:text-[2.5rem]">
            Thank You! 🎉
          </h1>

          <p className="mt-3 max-w-2xl text-sm text-[#555] sm:text-base">
            Your request has been received by{" "}
            <span className="font-semibold text-[#e9262b]">
              Advanced GroHair
            </span>
            . Our team will review your details and reach out shortly to confirm
            your consultation.
          </p>

          {/* Info card */}
          <section className="mt-8 w-full rounded-2xl bg-white p-6 text-left shadow-[0_8px_24px_rgba(0,0,0,0.06)] sm:p-7 lg:p-8">
            <h2 className="text-lg font-semibold text-[#2b2829] sm:text-xl">
              What happens next?
            </h2>
            <p className="mt-2 text-sm text-[#555] sm:text-[0.98rem]">
              We're excited to be a part of your hair restoration journey. Here's
              what you can expect:
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl bg-[#f9f9f9] p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#e9262b]">
                  Step 1
                </p>
                <h3 className="mt-1 text-sm font-semibold text-[#2b2829]">
                  Confirmation Call
                </h3>
                <p className="mt-1 text-xs text-[#555] sm:text-[0.78rem]">
                  Our care coordinator will contact you to confirm your details
                  and preferred time slot.
                </p>
              </div>

              <div className="rounded-xl bg-[#f9f9f9] p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#e9262b]">
                  Step 2
                </p>
                <h3 className="mt-1 text-sm font-semibold text-[#2b2829]">
                  Doctor Assessment
                </h3>
                <p className="mt-1 text-xs text-[#555] sm:text-[0.78rem]">
                  Our trichologist reviews your concerns and plans a customised
                  assessment for you.
                </p>
              </div>

              <div className="rounded-xl bg-[#f9f9f9] p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#e9262b]">
                  Step 3
                </p>
                <h3 className="mt-1 text-sm font-semibold text-[#2b2829]">
                  Personalised Plan
                </h3>
                <p className="mt-1 text-xs text-[#555] sm:text-[0.78rem]">
                  You&apos;ll receive a treatment roadmap designed to match your
                  hair goals and lifestyle.
                </p>
              </div>
            </div>

            {/* Small reassurance strip */}
            <div className="mt-6 rounded-xl border border-dashed border-[#e1e1e1] bg-[#fcfcfc] p-4 text-sm text-[#444] sm:flex sm:items-center sm:justify-between sm:gap-4">
              <p className="mb-3 text-sm sm:mb-0">
                <span className="font-semibold text-[#e9262b]">
                  10,000+ patients
                </span>{" "}
                have trusted Advanced GroHair for hair restoration and
                confidence-building treatments.
              </p>
              <p className="text-xs text-[#777] sm:text-[0.8rem]">
                Your information is secure and kept strictly confidential.
              </p>
            </div>
          </section>

          {/* CTAs */}
          <div className="mt-8 flex w-full flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
            <Link
              href="/"
              className="inline-flex w-full items-center justify-center rounded-full bg-[#e9262b] px-8 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#c51f24] sm:w-auto"
            >
              Back to Home
            </Link>

          </div>
        </div>
      </main>
       <GrohairFooter />
    </>
  );
}