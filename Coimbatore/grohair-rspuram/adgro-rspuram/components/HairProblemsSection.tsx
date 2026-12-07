"use client";

import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { useCallback } from "react";

const images = ["/Before-After-1.jpg", "/Before-After-2.jpg", "/Before-After-3.jpg", "/Before-After-4.jpg", "/Before-After-5.jpg", "/Before-After-6.jpg"];

export default function HairTransformCarousel() {
  const [emblaRef, embla] = useEmblaCarousel({ loop: true });

  const scrollPrev = useCallback(() => embla && embla.scrollPrev(), [embla]);
  const scrollNext = useCallback(() => embla && embla.scrollNext(), [embla]);

  return (
    <>
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap");
      `}</style>

      <section
        className="w-full bg-white py-12 sm:py-12 lg:py-12 max-[470px]:py-6"
        style={{ fontFamily: "'Outfit', sans-serif" }}
      >
        <div className="mx-auto max-w-7xl px-4 text-center">
          {/* Heading */}
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl leading-snug">
            Showcasing Our Stunning Hair <br /> Transformations
          </h2>

          {/* Sub-label */}
          <p className="mt-4 inline-block rounded-full border border-gray-300 px-6 py-2 text-sm font-medium text-gray-800">
            RESULTS MAY VARY FOR EACH INDIVIDUAL
          </p>

          {/* Carousel */}
          <div className="relative mt-10">
            {/* Arrows */}
            <button
              onClick={scrollPrev}
              className="absolute left-0 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/80 p-3 shadow-md transition hover:bg-white"
            >
              ◀
            </button>

            <button
              onClick={scrollNext}
              className="absolute right-0 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/80 p-3 shadow-md transition hover:bg-white"
            >
              ▶
            </button>

            {/* Carousel Container */}
            <div className="overflow-hidden" ref={emblaRef}>
              <div className="flex gap-4 sm:gap-6">
                {images.map((src, index) => (
                  <div
                    key={index}
                    className="flex-[0_0_85%] sm:flex-[0_0_60%] md:flex-[0_0_40%] lg:flex-[0_0_25%]"
                  >
                    {/* Card */}
                    <div className="h-full rounded-xl border border-gray-300 bg-white p-4 shadow-md">
                      <div className="relative h-64 w-full sm:h-72 lg:h-80">
                        <Image
                          src={src}
                          alt="Hair transformation"
                          fill
                          className="rounded-lg object-cover"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
