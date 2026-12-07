"use client";

import { useRef } from "react";

type Testimonial = {
  name: string;
  rating: number;
  text: string;
  date: string;
  verified: boolean;
};

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Prakash R",
    rating: 5,
    text: "Adgro Hair in Coimbatore gave me the best care. The procedure was painless, and the results exceeded my expectations. I highly recommend them to anyone considering a hair transplant.",
    date: "2 weeks ago",
    verified: true,
  },
  {
    name: "Vishnu M",
    rating: 5,
    text: "I struggled with hair loss for years, but Adgro Hair provided the perfect solution. Their expert team and advanced techniques made all the difference. My hair looks thick and healthy again!",
    date: "1 month ago",
    verified: true,
  },
  {
    name: "Ramesh K",
    rating: 5,
    text: "From consultation to post-surgery care, Adgro Hair was exceptional. The staff was friendly, and the procedure was smooth. I finally have my hairline back, and I couldn't be happier!",
    date: "3 weeks ago",
    verified: true,
  },
  {
    name: "Aravind S",
    rating: 4,
    text: "I was skeptical about hair transplants, but Adgro Hair changed my life! The results look completely natural, and I feel so much more confident now. The doctors were supportive throughout the process.",
    date: "2 months ago",
    verified: true,
  },
];

function StarIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      className={`h-5 w-5 ${filled ? "text-[#FFB400]" : "text-gray-300"}`}
      fill="currentColor"
      viewBox="0 0 20 20"
    >
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg className="h-6 w-6" viewBox="0 0 24 24">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

function VerifiedIcon() {
  return (
    <svg className="h-4 w-4 text-[#1A73E8]" fill="currentColor" viewBox="0 0 20 20">
      <path
        fillRule="evenodd"
        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function RatingStars({ rating }: { rating: number }) {
  const rounded = Math.round(rating);
  return (
    <div className="flex items-center space-x-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <StarIcon key={star} filled={star <= rounded} />
      ))}
    </div>
  );
}

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <article className="group relative flex h-full min-w-[85%] sm:min-w-[70%] md:min-w-[50%] lg:min-w-[33%] xl:min-w-[30%] flex-col rounded-xl border border-gray-100 bg-white p-6 shadow-sm snap-start transition-all duration-300 hover:shadow-lg hover:border-gray-200">
      {/* Google Icon and Header */}
      <div className="mb-4 flex items-start justify-between">
        <div className="flex items-center space-x-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white">
            <GoogleIcon />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{testimonial.name}</h3>
            <div className="mt-0.5 flex items-center space-x-1">
              <RatingStars rating={testimonial.rating} />
              <span className="ml-1 text-sm font-medium text-gray-900">
                {testimonial.rating.toFixed(1)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Review Text */}
      <p className="mb-4 flex-grow leading-relaxed text-gray-600 line-clamp-5">
        "{testimonial.text}"
      </p>

      {/* Date */}
      <div className="mt-auto border-t border-gray-100 pt-4">
        <span className="text-sm text-gray-500">{testimonial.date}</span>
      </div>

      {/* Hover Indicator */}
      <div className="absolute bottom-0 left-0 right-0 h-1 rounded-b-xl bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
    </article>
  );
}

export default function GoogleReviewsSection() {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const handleScroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    const scrollAmount = container.clientWidth * 0.8; // ~one card

    container.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  const avgRating =
    TESTIMONIALS.reduce((sum, t) => sum + t.rating, 0) / TESTIMONIALS.length;

  return (
    <>
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap");

        .line-clamp-5 {
          display: -webkit-box;
          -webkit-line-clamp: 5;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      <section
        className="w-full bg-gradient-to-b from-gray-50 to-white py-12 max-[470px]:py-6 sm:py-12 lg:py-12"
        style={{ fontFamily: "'Outfit', sans-serif" }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="mb-8 text-center sm:mb-8">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
              Hear From Our Happy Patients
            </h2>

            <div className="mb-6 flex items-center justify-center space-x-4">
              <div className="flex items-center">
                <div className="flex items-center">
                  <span className="mr-2 text-3xl font-bold text-gray-900">
                    {avgRating.toFixed(1)}
                  </span>
                  <RatingStars rating={avgRating} />
                </div>
                <span className="ml-2 text-sm text-gray-600">out of 5</span>
              </div>
            </div>
          </div>

          {/* Carousel */}
          <div className="relative">
            {/* Left arrow */}
            <button
              type="button"
              onClick={() => handleScroll("left")}
              className="absolute left-0 top-1/2 z-10 hidden -translate-y-1/2 items-center justify-center rounded-full border border-gray-300 bg-white p-2 text-gray-600 shadow-sm transition hover:bg-gray-50 md:flex"
            >
              <span className="text-xl font-semibold">‹</span>
            </button>

            {/* Right arrow */}
            <button
              type="button"
              onClick={() => handleScroll("right")}
              className="absolute right-0 top-1/2 z-10 hidden -translate-y-1/2 items-center justify-center rounded-full border border-gray-300 bg-white p-2 text-gray-600 shadow-sm transition hover:bg-gray-50 md:flex"
            >
              <span className="text-xl font-semibold">›</span>
            </button>

            {/* Scrollable container */}
            <div
              ref={scrollRef}
              className="scrollbar-hide flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2"
            >
              {TESTIMONIALS.map((testimonial, index) => (
                <TestimonialCard key={index} testimonial={testimonial} />
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <div className="mt-10 max-[470px]:mt-6 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href="#form">
            <button className="inline-flex items-center cursor-pointer justify-center rounded-xl bg-[#00786f] px-8 py-3.5 text-base font-semibold text-white shadow-lg transition-all duration-300 hover:from-emerald-700 hover:to-emerald-800 hover:shadow-xl hover:-translate-y-0.5">
              Book Your Consultation
              <svg
                className="ml-2 h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </button>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
