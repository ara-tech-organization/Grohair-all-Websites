"use client";

import GrohairFooter from "@/components/newfooter";
import { ThankHeader } from "@/components/thankheader";
import { useEffect } from "react";

const PRIMARY = "#e9262b";

function UsersIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-7 w-7"
      fill="none"
      stroke={PRIMARY}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 21v-2a3 3 0 0 0-3-3H5a3 3 0 0 0-3 3v2" />
      <circle cx="8" cy="9" r="3" />
      <path d="M22 21v-2a3 3 0 0 0-2-2.82" />
      <path d="M16 3.13a3 3 0 0 1 0 5.76" />
    </svg>
  );
}

function DoctorIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-7 w-7"
      fill="none"
      stroke={PRIMARY}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="7" r="3.5" />
      <path d="M6 20v-2.5A3.5 3.5 0 0 1 9.5 14h5A3.5 3.5 0 0 1 18 17.5V20" />
      <path d="M11 17h2" />
      <path d="M12 15v2" />
    </svg>
  );
}

function HeadsetIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-7 w-7"
      fill="none"
      stroke={PRIMARY}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 13V11A8 8 0 0 1 20 11v2" />
      <rect x="2" y="11" width="4" height="6" rx="1" />
      <rect x="18" y="11" width="4" height="6" rx="1" />
      <path d="M8 19a4 4 0 0 0 8 0" />
    </svg>
  );
}

function CardIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-7 w-7"
      fill="none"
      stroke={PRIMARY}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M2 9h20" />
      <path d="M6 15h4" />
      <path d="M14 15h2" />
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-7 w-7"
      fill="none"
      stroke={PRIMARY}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 21s-6-5.1-6-10a6 6 0 1 1 12 0c0 4.9-6 10-6 10z" />
      <circle cx="12" cy="11" r="2.2" />
    </svg>
  );
}

export default function AboutAdvancedGroHair() {
  // Scroll-in animation for cards
  useEffect(() => {
    if (typeof window === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            el.classList.remove("opacity-0", "translate-y-5");
            el.classList.add("opacity-100", "translate-y-0");
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    const elements = document.querySelectorAll<HTMLElement>(
      ".animate-on-scroll"
    );
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <>
    <ThankHeader />
     <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap");
      `}</style>
    <section className="bg-white mt-20 max-[470px]:mt-15 py-8 text-slate-900 sm:py-10 lg:py-12"style={{ fontFamily: "'Outfit', sans-serif" }}>
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-0">
        {/* Header */}
        <header className="text-center">
          <h1 className="relative mb-6 inline-block text-3xl font-bold leading-tight text-slate-900 sm:text-4xl lg:text-[2.6rem]">
            About Advanced GroHair
            <span
              className="absolute bottom-[-12px] left-1/2 h-1 w-20 -translate-x-1/2 rounded bg-[--primary]"
              style={{ backgroundColor: PRIMARY }}
            />
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base text-gray-600 sm:text-lg">
            Get Your Hair Back – 98% Proven Results!
          </p>
        </header>

        {/* Main content card */}
        <div className="mt-8 rounded-xl bg-white p-5 shadow-md sm:mt-10 sm:p-7 lg:p-9">
          {/* Section: Results stats */}
          <section className="mb-10 sm:mb-12 lg:mb-14">
            <h2
              className="mb-3 border-b-0 pb-2 text-xl font-semibold text-[var(--primary)] sm:text-2xl"
              style={{ color: PRIMARY }}
            >
              Our Results Speak for Themselves
            </h2>
            <p className="mb-4 text-sm text-slate-700 sm:text-base">
              Scientifically proven hair regrowth treatments trusted by 10,000+
              happy clients.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:grid-cols-4 sm:gap-4">
              {[
                { num: "10,000+", label: "Happy Customers" },
                { num: "90%", label: "Healthy Hair Growth" },
                { num: "96%", label: "Decrease in Dandruff" },
                { num: "93%", label: "Decrease in Hair Fall" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="animate-on-scroll rounded-lg bg-[#f9f9f9] px-3 py-4 text-center shadow-sm transition duration-500 opacity-0 translate-y-5 sm:px-4 sm:py-5"
                >
                  <div
                    className="mb-1 text-2xl font-bold sm:text-3xl"
                    style={{ color: PRIMARY }}
                  >
                    {item.num}
                  </div>
                  <div className="text-xs font-semibold text-slate-800 sm:text-sm">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Section: Why choose */}
          <section className="mb-10 sm:mb-12 lg:mb-14">
            <h2
              className="mb-3 pb-2 text-xl font-semibold sm:text-2xl"
              style={{ color: PRIMARY }}
            >
              Why Choose Advanced GroHair?
            </h2>
            <p className="mb-4 text-sm text-slate-700 sm:text-base">
              We&apos;re at the forefront of hair restoration, committed to
              changing lives. Don&apos;t settle for mere treatments; anticipate
              transformations. We&apos;re not just about fixing hair loss;
              we&apos;re here to restore your confidence and make your dream
              hair a reality.
            </p>

            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="animate-on-scroll flex flex-col items-center justify-center rounded-lg bg-[#f9f9f9] p-4 text-center shadow-sm transition duration-500 opacity-0 translate-y-5 sm:p-5">
                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[rgba(233,38,43,0.08)]">
                  <UsersIcon />
                </div>
                <h3 className="text-sm font-semibold text-slate-900 sm:text-base">
                  2000+ Hair Transformations
                </h3>
              </div>

              <div className="animate-on-scroll flex flex-col items-center justify-center rounded-lg bg-[#f9f9f9] p-4 text-center shadow-sm transition duration-500 opacity-0 translate-y-5 sm:p-5">
                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[rgba(233,38,43,0.08)]">
                  <DoctorIcon />
                </div>
                <h3 className="text-sm font-semibold text-slate-900 sm:text-base">
                  Board Certified Experts
                </h3>
              </div>

              <div className="animate-on-scroll flex flex-col items-center justify-center rounded-lg bg-[#f9f9f9] p-4 text-center shadow-sm transition duration-500 opacity-0 translate-y-5 sm:p-5">
                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[rgba(233,38,43,0.08)]">
                  <HeadsetIcon />
                </div>
                <h3 className="text-sm font-semibold text-slate-900 sm:text-base">
                  24/7 Support
                </h3>
              </div>

              <div className="animate-on-scroll flex flex-col items-center justify-center rounded-lg bg-[#f9f9f9] p-4 text-center shadow-sm transition duration-500 opacity-0 translate-y-5 sm:p-5">
                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[rgba(233,38,43,0.08)]">
                  <CardIcon />
                </div>
                <h3 className="text-sm font-semibold text-slate-900 sm:text-base">
                  No Cost EMI
                </h3>
              </div>

              <div className="animate-on-scroll flex flex-col items-center justify-center rounded-lg bg-[#f9f9f9] p-4 text-center shadow-sm transition duration-500 opacity-0 translate-y-5 sm:p-5">
                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[rgba(233,38,43,0.08)]">
                  <MapPinIcon />
                </div>
                <h3 className="text-sm font-semibold text-slate-900 sm:text-base">
                  100+ Clinics Nationwide
                </h3>
              </div>
            </div>
          </section>

          {/* Quote */}
          <section className="my-6 rounded-lg border-l-4 bg-[#f9f9f9] px-4 py-5 text-center shadow-sm sm:my-8 sm:px-6 sm:py-6">
            <p className="mb-2 text-base font-medium italic text-slate-900 sm:text-lg">
              &quot;No Matter How You Lost Them, We Will Bring Your Hair
              Back&quot;
            </p>
            <p
              className="text-xs font-semibold sm:text-sm"
              style={{ color: PRIMARY }}
            >
              - Advanced GroHair Promise
            </p>
          </section>

          {/* Our approach */}
          <section className="mb-10 sm:mb-12 lg:mb-14">
            <h2
              className="mb-3 pb-2 text-xl font-semibold sm:text-2xl"
              style={{ color: PRIMARY }}
            >
              Our Approach
            </h2>
            <p className="mb-3 text-sm text-slate-700 sm:text-base">
              Right here in Coimbatore, Advanced GroHair offers proven hair loss
              solutions to help you regain your confidence. No matter the cause,
              our experienced trichologists have the expertise to bring your
              hair back.
            </p>
            <p className="mb-3 text-sm text-slate-700 sm:text-base">
              We don&apos;t believe in a one-size-fits-all approach. Our
              trichologists analyze your hair and scalp to create a customized
              treatment plan designed to achieve your desired hair goals.
            </p>
            <p className="text-sm text-slate-700 sm:text-base">
              Advanced GroHair hair rejuvenation solutions are powered by years
              of research and cutting-edge technology, ensuring you see the
              results you desire.
            </p>
          </section>

          {/* Hair concerns / services */}
          <section>
            <h2
              className="mb-3 pb-2 text-xl font-semibold sm:text-2xl"
              style={{ color: PRIMARY }}
            >
              We Tackle Your Toughest Hair Concerns
            </h2>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {[
                {
                  title: "Hair Loss",
                  text: "Whether you're noticing gradual thinning, sudden shedding, or bald spots, our solutions are tailored to address your needs and revive your hair's health.",
                },
                {
                  title: "Baldness",
                  text: "Regain a full head of hair and boost your confidence with our advanced restoration techniques, restoring both your hair and self-assurance.",
                },
                {
                  title: "Hair Thinning",
                  text: "Restore your hair's thickness and achieve a fuller look with our specialized treatments, designed to combat thinning effectively.",
                },
                {
                  title: "Alopecia Areata",
                  text: "Find effective treatments for patchy hair loss caused by Alopecia Areata, promoting healthy hair growth and restoring your natural appearance.",
                },
                {
                  title: "Receding Hairline",
                  text: "Halt the progression of a receding hairline and regain your youthful look with our personalized solutions, ensuring you feel confident once again.",
                },
                {
                  title: "Genetic Hair Loss",
                  text: "Combat hereditary hair loss patterns with our personalized treatments, targeting the root cause and promoting healthy hair growth for restored confidence.",
                },
              ].map((service) => (
                <div
                  key={service.title}
                  className="animate-on-scroll rounded-lg border-l-4 border-[var(--primary)] bg-[#f9f9f9] p-4 shadow-sm transition duration-500 opacity-0 translate-y-5 sm:p-5"
                  style={{ borderColor: PRIMARY }}
                >
                  <h3 className="mb-2 text-base font-semibold text-slate-900 sm:text-lg">
                    {service.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                    {service.text}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </section>
         <GrohairFooter />
    </>
  );
}
