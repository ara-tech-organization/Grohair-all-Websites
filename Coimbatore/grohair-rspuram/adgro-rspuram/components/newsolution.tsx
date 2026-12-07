"use client";

import Image from "next/image";

const concerns = [
  {
    title: "Hair Loss",
    image: "/Frame-3.jpg",
    description:
      "Whether you're noticing gradual thinning, sudden shedding, or bald spots, our solutions are tailored to address your needs and revive your hair’s health.",
  },
  {
    title: "Baldness",
    image: "/Frame-2.jpg",
    description:
      "Regain a full head of hair and boost your confidence with our advanced restoration techniques, restoring both your hair and self-assurance.",
  },
  {
    title: "Hair Thinning",
    image: "/Frame-4.jpg",
    description:
      "Restore your hair’s thickness and achieve a fuller look with our specialized treatments, designed to combat thinning effectively.",
  },
  {
    title: "Alopecia Areata",
    image: "/Frame-7.jpg",
    description:
      "Find effective treatments for patchy hair loss caused by Alopecia Areata, promoting healthy hair growth and restoring your natural appearance.",
  },
  {
    title: "Receding Hairline",
    image: "/Frame-5.jpg",
    description:
      "Halt the progression of a receding hairline and regain your youthful look with our personalized solutions, ensuring you feel confident once again.",
  },
  {
    title: "Genetic Hair Loss",
    image: "/Frame-6.jpg",
    description:
      "Combat hereditary hair loss patterns with our personalized treatments, targeting the root cause and promoting healthy hair growth for restored confidence.",
  },
];

export default function HairConcernsSection() {
  return (
    <>
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap");
      `}</style>

      <section
        className="w-full bg-[#f3f8f7] py-12 sm:py-16 max-[470px]:py-6 lg:py-20"
        style={{ fontFamily: "'Outfit', sans-serif" }}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-0">
          {/* Tag */}
          <div className="flex justify-center">
            <span className="inline-block rounded-full border border-gray-300 bg-white px-5 py-1.5 text-xs sm:text-sm font-semibold tracking-wide text-gray-700">
              SOLUTIONS
            </span>
          </div>

          {/* Heading */}
          <h2 className="mt-4 text-center text-3xl font-semibold text-slate-900 sm:text-4xl lg:text-5xl">
            We Tackle Your Toughest Hair Concerns
          </h2>

          {/* Cards grid */}
          <div className="mt-10 max-[470px]:mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {concerns.map((item) => (
              <div
                key={item.title}
                className="overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                {/* Image */}
                <div className="relative h-52 w-full sm:h-56">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Text */}
                <div className="px-6 pb-6 pt-5">
                  <h3 className="text-center text-xl sm:text-2xl font-semibold text-[#e6303a]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-center text-base sm:text-lg leading-relaxed text-slate-700">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-10 flex justify-center">
            <a href="#form">
            <button className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-teal-700 px-9 py-3.5 text-base sm:text-lg font-semibold text-white shadow-md transition hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2">
              Book Your Consultation
              <span className="text-xl">➜</span>
            </button>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
