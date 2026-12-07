"use client";

import { useState } from "react";

type FaqItem = {
  question: string;
  answer: string;
};

const FAQS: FaqItem[] = [
  {
    question: "What is oxygen laser therapy, and how does it work?",
    answer:
      "Oxygen laser therapy combines focused light energy with oxygen-enriched delivery to stimulate hair follicles, improve scalp circulation, and support healthier hair growth over time.",
  },
  {
    question: "Is oxygen laser therapy safe and effective?",
    answer:
      "Yes. When performed by trained professionals, oxygen laser therapy is a non-invasive and generally well-tolerated procedure with minimal discomfort and no downtime.",
  },
  {
    question:
      "What is a cosmetic hair system, and how does it differ from traditional wigs?",
    answer:
      "A cosmetic hair system is custom-designed, blends seamlessly with your natural hairline and density, and is fixed more securely than traditional wigs for a natural, everyday look.",
  },
  {
    question:
      "How long does a cosmetic hair system last, and how is it maintained?",
    answer:
      "With proper care and regular maintenance visits, most cosmetic hair systems can last several months, depending on lifestyle, hair type, and maintenance routines.",
  },
  {
    question: "What is mesotherapy, and how does it help with hair loss?",
    answer:
      "Mesotherapy uses micro-injections of vitamins, minerals, and growth-supporting ingredients directly into the scalp to nourish follicles and help reduce hair fall.",
  },
  {
    question:
      "Are there any side effects associated with mesotherapy for hair loss?",
    answer:
      "Side effects are usually mild—such as temporary redness, sensitivity, or small bumps—and typically resolve within a short period after treatment.",
  },
  {
    question: "What is a hair transplant, and how does it work?",
    answer:
      "A hair transplant involves relocating healthy follicles from a donor area to thinning or bald areas to restore natural hair growth.",
  },
  {
    question:
      "What are the factors to consider before undergoing a hair transplant?",
    answer:
      "Key factors include donor hair availability, overall health, the cause and pattern of hair loss, realistic expectations, and a detailed consultation with a qualified surgeon.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleIndex = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <>
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&display=swap");
      `}</style>

      <section
        className="w-full bg-white py-12 max-[470px]:py-6 sm:py-12 lg:py-12"
        style={{ fontFamily: "'Outfit', sans-serif" }}
      >
        <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-0">
          {/* Tag */}
          <div className="flex justify-center">
            <span className="inline-block rounded-full border border-gray-300 bg-white px-6 py-1.5 text-xs sm:text-sm font-semibold tracking-wide text-gray-700">
              FAQ&apos;S
            </span>
          </div>

          {/* Heading */}
          <h2 className="mt-4 text-center text-3xl sm:text-4xl lg:text-5xl font-semibold text-slate-900 leading-tight">
            Common FAQ Questions
          </h2>

          {/* FAQ List */}
          <div className="mt-10 max-[470px]:mt-2 space-y-1 sm:space-y-2">
            {FAQS.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div key={item.question} className="border-b border-gray-300">
                  <button
                    type="button"
                    onClick={() => toggleIndex(index)}
                    className="flex w-full items-center justify-between py-5 text-left text-base sm:text-lg lg:text-xl font-medium text-slate-900"
                  >
                    <span>{item.question}</span>
                    <span
                      className={`ml-4 inline-flex h-7 w-7 items-center justify-center text-gray-700 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-5 w-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </span>
                  </button>

                  {isOpen && (
                    <div className="pb-5 text-sm sm:text-base lg:text-lg leading-relaxed text-slate-700">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* CTA Button */}
          <div className="mt-12 max-[470px]:mt-8 flex justify-center">
            <a href="#form">
            <button className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-teal-700 px-10 py-4 text-base sm:text-lg font-semibold text-white shadow-md transition hover:bg-teal-800">
              Book Your Consultation
              <span className="text-2xl">➜</span>
            </button>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
