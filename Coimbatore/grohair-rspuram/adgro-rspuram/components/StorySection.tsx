"use client";

import { useEffect, useState } from "react";

type Stat = {
  label: string;
  value: number;
  suffix?: string; // %, +, etc.
};

const STATS: Stat[] = [
  { value: 10000, suffix: "+", label: "Happy Customers" },
  { value: 90, suffix: "%", label: "Healthy Hair Growth" },
  { value: 96, suffix: "%", label: "Decrease in Dandruff" },
  { value: 93, suffix: "%", label: "Decrease in Hair Fall" },
];

export default function NumbersSection() {
  const [counts, setCounts] = useState<number[]>(STATS.map(() => 0));

  const formatNumber = (n: number) =>
    n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");

  useEffect(() => {
    const duration = 1500; // ms
    const start = performance.now();

    const animate = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);

      setCounts(STATS.map((stat) => Math.floor(stat.value * progress)));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, []);

  return (
    <>
    <style jsx global>{`
      @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap');
      `}</style>
    <section className="w-full bg-white py-12 sm:py-16 lg:py-20 max-[470px]:py-6"style={{fontFamily: "'Outfit', sans-serif"}}>
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
          Our Numbers Speak for Themselves
        </h2>

        <div className="mt-10 max-[470px]:mt-5 grid grid-cols-1 gap-10 border-t border-gray-200 pt-10 sm:grid-cols-2 sm:gap-12 sm:pt-12 lg:grid-cols-4 lg:divide-x lg:divide-gray-200">
          {STATS.map((stat, index) => (
            <div
              key={stat.label}
              className="flex flex-col items-center px-2 text-center sm:px-4"
            >
              <p className="text-4xl font-semibold text-red-600 sm:text-5xl lg:text-6xl">
                {index === 0
                  ? `${formatNumber(counts[index])}${stat.suffix ?? ""}`
                  : `${counts[index]}${stat.suffix ?? ""}`}
              </p>
              <p className="mt-4 text-base font-medium text-slate-800 sm:text-lg lg:text-xl">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
    </>
  );
}
