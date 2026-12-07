"use client";

import Image from "next/image";

export default function WhyGrohairSection() {
  return (
    <>
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap");
      `}</style>

      <section
        className="w-full bg-white py-12 max-[470px]:py-6 sm:py-12 lg:py-12"
        style={{ fontFamily: "'Outfit', sans-serif" }}
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-12 max-[470px]:gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:gap-20 lg:px-8">
          {/* Left content */}
          <div className="w-full lg:w-1/2">
            <h2 className="text-3xl font-semibold text-slate-900 sm:text-4xl lg:text-5xl">
              Why Advanced grohair?
            </h2>

            <p className="mt-6 text-base leading-relaxed text-slate-700 sm:text-lg">
              We&apos;re at the forefront of hair restoration, committed to changing
              lives. Don&apos;t settle for mere treatments; anticipate
              transformations. We&apos;re not just about fixing hair loss;
              we&apos;re here to restore your confidence and make your dream hair
              a reality.
            </p>

            {/* Bullet points */}
            <ul className="mt-8 space-y-3 text-left">
              <li className="flex items-center gap-3 text-base text-slate-800 sm:text-lg">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-sm text-white">
                  ✓
                </span>
                <span>2000+ Hair Transformations</span>
              </li>
              <li className="flex items-center gap-3 text-base text-slate-800 sm:text-lg">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-sm text-white">
                  ✓
                </span>
                <span>Board Certified Experts</span>
              </li>
              <li className="flex items-center gap-3 text-base text-slate-800 sm:text-lg">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-sm text-white">
                  ✓
                </span>
                <span>24/7 Support</span>
              </li>
              <li className="flex items-center gap-3 text-base text-slate-800 sm:text-lg">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-sm text-white">
                  ✓
                </span>
                <span>No Cost EMI</span>
              </li>
              <li className="flex items-center gap-3 text-base text-slate-800 sm:text-lg">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-sm text-white">
                  ✓
                </span>
                <span>100+ Clinics Nationwide</span>
              </li>
            </ul>

            {/* CTA Button */}
            <a href="#form">
            <button className="mt-8 cursor-pointer inline-flex items-center gap-2 rounded-xl bg-teal-700 px-8 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2">
              Book an Appointment
              <span className="text-lg">➜</span>
            </button>
            </a>
          </div>

          {/* Right image */}
          <div className="flex w-full justify-center lg:w-1/2">
            <div className="relative w-full max-w-md sm:max-w-lg lg:max-w-xl xl:max-w-2xl aspect-[4/3]">
              <Image
                src="/Frame-14404.jpg"
                alt="Advanced grohair hair restoration box"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
