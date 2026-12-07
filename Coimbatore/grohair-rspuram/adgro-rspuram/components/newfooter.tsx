"use client";

import Image from "next/image";
import { MapPin, Phone, Mail } from "lucide-react";

export default function GrohairFooter() {
  return (
    <>
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&display=swap");
      `}</style>

      <footer
        className="w-full bg-[#111] text-white"
        style={{ fontFamily: "'Outfit', sans-serif" }}
      >
        {/* Main footer content */}
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-10 lg:flex-row lg:justify-between lg:gap-16">
            {/* Left column */}
            <div className="flex flex-col items-center text-center lg:items-start lg:text-left lg:w-1/2">
              {/* Logo */}
              <div className="relative h-28 w-72 sm:h-32 sm:w-80">
                <Image
                  src="/logo.jpg"
                  alt="Advanced GroHair Logo"
                  fill
                  className="object-contain"
                />
              </div>

              {/* Heading */}
              <h2 className="mt-6 text-xl font-bold italic leading-snug sm:text-2xl lg:text-[1.65rem]">
                Ready to Begin Your Hair & Skin Transformation?
              </h2>

              {/* CTA Buttons */}
              <div className="mt-6 flex flex-wrap gap-4">
                <a
                  href="#form"
                  className="rounded-md bg-[#ea2629] px-6 py-3 text-sm font-bold text-white transition hover:bg-red-700 sm:text-base"
                >
                  Book an Appointment
                </a>
                <a
                  href="tel:+919047466900"
                  className="flex items-center gap-2 rounded-md border-2 border-white px-6 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-black sm:text-base"
                >
                  <Phone className="h-4 w-4" />
                  Call Now
                </a>
              </div>

              {/* Contact details */}
              <div className="mt-8 space-y-3 text-sm text-gray-200 sm:text-base">
                <a
                  href="tel:+919047466900"
                  className="flex items-center justify-center gap-3 hover:underline lg:justify-start"
                >
                  <Phone className="h-4 w-4 flex-shrink-0 text-[#ea2629]" />
                  +91 9047466900
                </a>
                <a
                  href="mailto:customercare@adgrohaircoimbatore.com"
                  className="flex items-center justify-center gap-3 hover:underline lg:justify-start"
                >
                  <Mail className="h-4 w-4 flex-shrink-0 text-[#ea2629]" />
                  customercare@adgrohaircoimbatore.com
                </a>
                <div className="flex items-start justify-center gap-3 lg:justify-start">
                  <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#ea2629]" />
                  <span>
                    Advanced GroHair &amp; GloSkin R.S. Puram, Coimbatore
                  </span>
                </div>
              </div>
            </div>

            {/* Right column: Map */}
            <div className="flex w-full items-center justify-center lg:w-1/2">
              <div className="w-full overflow-hidden rounded-xl shadow-lg">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d476493.3327787052!2d76.946455!3d11.009822!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8590fe26ec521%3A0xe357a1585b4ebc31!2sAdvanced%20GroHair%20%26%20GloSkin%20R.S.%20Puram%2C%20Coimbatore!5e1!3m2!1sen!2sus!4v1764850266784!5m2!1sen!2sus"
                  width="100%"
                  height="350"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="md:h-[400px]"
                  aria-label="Advanced GroHair clinic location on Google Maps"
                ></iframe>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-gray-400 sm:flex-row sm:px-6 sm:text-sm lg:px-8">
            <span>
              © <span className="font-semibold text-[#ea2629]">Grohair &amp; GloSkin</span>
            </span>
            <span>
              <a href="/privacy-policy" className="font-medium text-[#ea2629] hover:underline">
                Privacy Policy
              </a>
              {" | Crafted with Excellence by "}
              <a
                href="https://www.aradiscoveries.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#ea2629] hover:underline"
              >
                ARA Discoveries Pvt.Ltd
              </a>
            </span>
          </div>
        </div>

        {/* Mobile sticky bottom bar */}
        <div className="lg:hidden max-[470px]:flex fixed bottom-0 left-0 right-0 z-50 w-full">
          <a
            href="tel:+919047466900"
            className="flex-1 flex items-center justify-center gap-2 py-4 bg-[#ea2629] text-white font-bold text-base transition-all duration-300 hover:bg-red-800 active:translate-y-px"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="white">
              <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z" />
            </svg>
            Call Now
          </a>
          <a
            href="#form"
            className="flex-1 flex items-center justify-center gap-2 py-4 bg-black text-white font-bold text-base transition-all duration-300 hover:bg-blue-800 active:translate-y-px"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="white">
              <path d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2zm0 15l-5-2.18L7 18V5h10v13z" />
            </svg>
            Book Now
          </a>
        </div>
      </footer>
    </>
  );
}
