"use client";

const items = [
  {
    title: "Exclusive Patented Treatments",
    icon: "money",
  },
  {
    title: "State-of-the-Art Technology",
    icon: "doctor",
  },
  {
    title: "Safety Assured",
    icon: "doctor",
  },
  {
    title: "Minimal Downtime",
    icon: "doctor",
  },
];

function MoneyBagIcon() {
  return (
    <svg
      viewBox="0 0 48 48"
      className="h-10 w-10"
      fill="none"
      stroke="#e53035"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 10c0-2 2-4 4-4s4 2 4 4" />
      <path d="M18 10h12l-3 4h-6z" />
      <path d="M14 22c0-4 4-8 10-8s10 4 10 8v6c0 5-4 9-10 9s-10-4-10-9z" />
      <path d="M24 20c-2 0-3 1-3 2.5 0 1.2.8 2 2.2 2.3l1.2.3c1.4.3 2.4 1 2.4 2.3C27 30 26 31 24 31s-3-.9-3-2.7" />
    </svg>
  );
}

function DoctorIcon() {
  return (
    <svg
      viewBox="0 0 48 48"
      className="h-10 w-10"
      fill="none"
      stroke="#e53035"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="24" cy="15" r="6" />
      <path d="M16 32c1.8-3 4.8-5 8-5s6.2 2 8 5" />
      <path d="M16 38v-4a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v4" />
      <path d="M24 27v4" />
      <path d="M21 31h6" />
    </svg>
  );
}

export default function UspStrip() {
  return (
    <>
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600&display=swap");
      `}</style>

      <section
        className="w-full bg-white py-20 sm:py-20 max-[470px]:py-10"
        style={{ fontFamily: "'Outfit', sans-serif" }}
      >
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid grid-cols-1 gap-8 items-center justify-items-start sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
            {items.map((item) => (
              <div
                key={item.title}
                className="flex items-center gap-4 sm:gap-5"
              >
                {/* Icon container */}
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-[#e53035]">
                  {item.icon === "money" ? <MoneyBagIcon /> : <DoctorIcon />}
                </div>

                {/* Text */}
                <p className="max-w-xs text-base font-semibold leading-snug text-slate-900 sm:text-lg">
                  {item.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
