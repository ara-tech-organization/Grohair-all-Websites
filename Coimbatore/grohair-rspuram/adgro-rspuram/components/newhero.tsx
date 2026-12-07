"use client";

import Image from "next/image";
import { FormEvent, useState, useEffect } from "react";
import { useRouter } from "next/navigation";

type HairHeroProps = {
  backgroundImage?: string;
  beforeImage?: string;
  onSubmit?: (e: FormEvent<HTMLFormElement>) => void;
};

export default function HairHero({
  backgroundImage = "/rspuramban.png",
  beforeImage = "/Before-After-1.jpg",
  onSubmit,
}: HairHeroProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    concern: "",
    date: "",
    time: "",
  });
  const [captcha, setCaptcha] = useState("");
  const [captchaInput, setCaptchaInput] = useState("");

  const generateCaptcha = () => {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let result = "";
    for (let i = 0; i < 6; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptcha(result);
    setCaptchaInput("");
  };

  useEffect(() => {
    generateCaptcha();
  }, []);
  const [currentPageUrl, setCurrentPageUrl] = useState("");

  useEffect(() => {
    // Get current page URL
    if (typeof window !== "undefined") {
      setCurrentPageUrl(window.location.href);
    }
  }, []);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (onSubmit) {
      onSubmit(e);
      return;
    }

    // Validate captcha
    if (captchaInput.toUpperCase() !== captcha.toUpperCase()) {
      alert("Invalid captcha. Please try again.");
      generateCaptcha();
      return;
    }

    // Validate form
    if (!formData.name || !formData.phone) {
      alert("Please provide both name and phone number");
      return;
    }

    const phoneRegex = /^[0-9\s\-\(\)\+]{10,}$/;
    const cleanedPhone = formData.phone.replace(/\D/g, '');
    if (cleanedPhone.length < 10) {
      alert("Please provide a valid phone number with at least 10 digits");
      return;
    }

    setIsSubmitting(true);

    try {
      // Send to TeleCRM API with page URL
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          concern: formData.concern || "Oxygen Laser Therapy",
          source: "website-leads",
          pageUrl: currentPageUrl, // Send current page URL
        }),
      });

      const result = await response.json();

      if (result.success) {
        // Trigger Google Analytics conversion
        if (typeof window !== "undefined" && (window as any).gtag) {
          (window as any).gtag("event", "conversion", {
            send_to: "AW-17539102170/ZM3nCKv2ypYbENrrpatB",
          });
        }

        // Redirect to thank you page with form data as query parameters
        const queryParams = new URLSearchParams({
          name: encodeURIComponent(formData.name),
          phone: encodeURIComponent(formData.phone),
          email: encodeURIComponent(formData.email),
          concern: encodeURIComponent(formData.concern || "Oxygen Laser Therapy"),
          source: encodeURIComponent(currentPageUrl || "website-leads"),
        });

        router.push(`/thank-you?${queryParams.toString()}`);
      } else {
        throw new Error(result.message || "Failed to submit form");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      alert("Failed to submit your consultation request. Please try again or call us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Carousel state
  const [currentIndex, setCurrentIndex] = useState(0);

  // Sample before images only - replace with your actual images
  const beforeImages = [
    {
      image: beforeImage,
      label: "Client - Month 1",
    },
    {
      image: "/Before-After-2.jpg", // Replace with actual image
      label: "Client - Month 1",
    },
    {
      image: "/Before-After-3.jpg", // Replace with actual image
      label: "Client - Month 2",
    },
    {
      image: "/Before-After-4.jpg", // Replace with actual image
      label: "Client - Month 1",
    },
    {
      image: "/Before-After-5.jpg", // Replace with actual image
      label: "Client - Month 2",
    },
  ];

  // Auto-rotate carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === beforeImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 4000); // Change image every 4 seconds

    return () => clearInterval(interval);
  }, [beforeImages.length]);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === beforeImages.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? beforeImages.length - 1 : prevIndex - 1
    );
  };

  // Professional SVG Icons
  const MedalIcon = () => (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="mr-2 inline-block"
    >
      <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
    </svg>
  );

  const TrophyIcon = () => (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="mr-2 inline-block"
    >
      <path d="M20.38 8.57L18.46 8.29C18.24 7.66 17.9 7.09 17.46 6.6L18.37 5.19L17.19 4L15.79 4.92C15.3 4.5 14.73 4.18 14.1 4L13.82 2.05H10.18L9.9 4C9.27 4.18 8.7 4.5 8.21 4.92L6.81 4L5.63 5.19L6.54 6.6C6.1 7.09 5.76 7.66 5.54 8.29L3.62 8.57L3.62 10.57L5.54 10.85C5.76 11.48 6.1 12.05 6.54 12.54L5.63 13.95L6.81 15.14L8.21 14.22C8.7 14.64 9.27 14.96 9.9 15.14L10.18 17.09H13.82L14.1 15.14C14.73 14.96 15.3 14.64 15.79 14.22L17.19 15.14L18.37 13.95L17.46 12.54C17.9 12.05 18.24 11.48 18.46 10.85L20.38 10.57V8.57ZM12 14.5C10.07 14.5 8.5 12.93 8.5 11C8.5 9.07 10.07 7.5 12 7.5C13.93 7.5 15.5 9.07 15.5 11C15.5 12.93 13.93 14.5 12 14.5Z" />
    </svg>
  );

  const StarIcon = () => (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="mr-2 inline-block"
    >
      <path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z" />
    </svg>
  );

  const PhoneIcon = () => (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="mr-2 inline-block"
    >
      <path d="M6.62 10.79C8.06 13.62 10.38 15.94 13.21 17.38L15.41 15.18C15.68 14.91 16.08 14.82 16.43 14.94C17.55 15.31 18.75 15.5 20 15.5C20.55 15.5 21 15.95 21 16.5V20C21 20.55 20.55 21 20 21C10.61 21 3 13.39 3 4C3 3.45 3.45 3 4 3H7.5C8.05 3 8.5 3.45 8.5 4C8.5 5.25 8.69 6.45 9.06 7.57C9.18 7.92 9.09 8.32 8.82 8.59L6.62 10.79Z" />
    </svg>
  );

  return (
    <>
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap");

        /* FIXED Marquee animation for immediate display */
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .marquee-container {
          width: 100%;
          overflow: hidden;
          white-space: nowrap;
          position: relative;
        }

        .marquee-content {
          display: inline-flex;
          animation: marquee 40s linear infinite;
          will-change: transform;
        }

        .marquee-content:hover {
          animation-play-state: paused;
        }

        /* For better performance on mobile */
        @media (max-width: 768px) {
          .marquee-content {
            animation: marquee 60s linear infinite;
          }
        }

        /* Pulse effect button styles */
        @keyframes pulseGlow {
          0% {
            box-shadow: 0 0 0 0 rgba(234, 38, 41, 0.4);
          }
          70% {
            box-shadow: 0 0 0 12px rgba(234, 38, 41, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(234, 38, 41, 0);
          }
        }

        .pulse-effect-btn {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 12px 24px;
          background-color: #e9262b;
          color: white !important;
          font-family: "Outfit", sans-serif;
          font-weight: 600;
          font-size: 16px;
          text-transform: capitalize;
          border-radius: 30px;
          text-decoration: none;
          cursor: pointer;
          border: none;
          outline: none;
          overflow: hidden;
          z-index: 1;
          white-space: nowrap;

          animation: pulseGlow 2s infinite ease-in-out;
          transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
        }

        .pulse-effect-btn .phone-icon {
          transition: transform 0.3s ease;
          flex-shrink: 0;
          width: 18px;
          height: 18px;
        }

        .pulse-effect-btn:hover,
        .pulse-effect-btn:focus {
          color: white !important;
          animation: none;
          transform: scale(1.05);
          box-shadow: 0 10px 20px rgba(234, 38, 41, 0.2),
            0 0 0 6px rgba(234, 38, 41, 0.1);
        }

        .pulse-effect-btn:hover .phone-icon {
          transform: rotate(15deg);
        }

        .pulse-effect-btn:active {
          transform: scale(0.98);
        }

        /* Responsive adjustments for pulse-effect-btn */
        @media (max-width: 320px) {
          .pulse-effect-btn {
            padding: 8px 12px;
            font-size: 12px;
            gap: 4px;
          }

          .pulse-effect-btn .phone-icon {
            width: 14px;
            height: 14px;
          }
        }

        @media (min-width: 321px) and (max-width: 425px) {
          .pulse-effect-btn {
            padding: 10px 16px;
            font-size: 14px;
            gap: 6px;
          }

          .pulse-effect-btn .phone-icon {
            width: 16px;
            height: 16px;
          }
        }

        @media (min-width: 426px) and (max-width: 767px) {
          .pulse-effect-btn {
            padding: 12px 20px;
            font-size: 15px;
            gap: 8px;
          }

          .pulse-effect-btn .phone-icon {
            width: 18px;
            height: 18px;
          }
        }

        @media (min-width: 768px) and (max-width: 1023px) {
          .pulse-effect-btn {
            padding: 12px 22px;
            font-size: 16px;
            gap: 8px;
          }

          .pulse-effect-btn .phone-icon {
            width: 18px;
            height: 18px;
          }
        }

        @media (min-width: 1024px) and (max-width: 1399px) {
          .pulse-effect-btn {
            padding: 14px 26px;
            font-size: 17px;
            gap: 8px;
          }

          .pulse-effect-btn .phone-icon {
            width: 18px;
            height: 18px;
          }
        }

        @media (min-width: 1400px) {
          .pulse-effect-btn {
            padding: 14px 28px;
            font-size: 17px;
          }

          .pulse-effect-btn .phone-icon {
            width: 18px;
            height: 18px;
          }
        }

        /* Header height compensation - responsive */
        @media (max-width: 768px) {
          section.min-h-screen {
            padding-top: 5rem !important;
          }
        }

        @media (min-width: 769px) and (max-width: 1024px) {
          section.min-h-screen {
            padding-top: 5.5rem !important;
          }
        }

        @media (min-width: 1025px) {
          section.min-h-screen {
            padding-top: 6rem !important;
          }
        }

        /* Carousel styles */
        .carousel-container {
          position: relative;
          overflow: hidden;
        }

        .carousel-slide {
          transition: transform 0.5s ease-in-out;
        }

        .carousel-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background-color: rgba(255, 255, 255, 0.5);
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .carousel-dot.active {
          background-color: #e9262b;
          transform: scale(1.2);
        }

        .carousel-dot:hover {
          background-color: #e9262b;
        }

        .carousel-nav-btn {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          background-color: rgba(255, 255, 255, 0.9);
          width: 36px;
          height: 36px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 20;
          transition: all 0.3s ease;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
        }

        .carousel-nav-btn:hover {
          background-color: white;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
          transform: translateY(-50%) scale(1.1);
        }

        .carousel-nav-btn.prev {
          left: 10px;
        }

        .carousel-nav-btn.next {
          right: 10px;
        }

        @media (max-width: 768px) {
          .carousel-nav-btn {
            width: 32px;
            height: 32px;
          }
        }
      `}</style>

      <section
        className="relative min-h-screen w-full overflow-hidden pt-16"
        style={{ fontFamily: "'Outfit', sans-serif" }}
      >
        {/* Full section background image */}
        <div className="absolute inset-0 -z-20">
          <Image
            src={backgroundImage}
            alt="Hair regrowth treatment background"
            fill
            priority
            className="object-cover"
            quality={100}
            sizes="100vw"
          />
          {/* Background overlay for better readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-white/65 via-white/70 to-white/50" />
        </div>

        {/* Main container */}
        <div className="relative z-10 mx-auto grid w-full max-w-8xl grid-cols-1 gap-8 px-4 pt-6 pb-10 sm:px-6 lg:grid-cols-3 lg:items-center lg:gap-10 lg:pt-8 lg:pb-16 xl:px-8">
          {/* Before images card - Carousel */}
          <div className="flex justify-center lg:justify-start">
            <div className="carousel-container relative w-full max-w-lg rounded-2xl bg-white/95 p-4 shadow-2xl ring-1 ring-black/5 backdrop-blur-sm">
              <div className="relative overflow-hidden rounded-xl">
                <div className="carousel-slide">
                  <div className="flex items-end justify-center">
                    {/* Wider before image, same height */}
                    <div className="relative w-full max-w-[22rem] overflow-hidden rounded-lg border border-gray-200 bg-gray-50">
                      <div className="relative h-64 xs:h-72 sm:h-80 lg:h-96 w-full">
                        <Image
                          src={beforeImages[currentIndex].image}
                          alt={`Hair treatment client - ${beforeImages[currentIndex].label}`}
                          fill
                          className="object-cover"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 22rem"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Carousel Navigation Buttons */}
                <button
                  onClick={prevSlide}
                  className="carousel-nav-btn prev"
                  aria-label="Previous image"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="15 18 9 12 15 6"></polyline>
                  </svg>
                </button>

                <button
                  onClick={nextSlide}
                  className="carousel-nav-btn next"
                  aria-label="Next image"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg>
                </button>

                {/* Carousel Dots Indicator */}
                <div className="mt-4 flex justify-center space-x-2">
                  {beforeImages.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentIndex(index)}
                      className={`carousel-dot ${
                        index === currentIndex ? "active" : ""
                      }`}
                      aria-label={`Go to slide ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Center content */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <h1 className="text-3xl font-extrabold leading-tight text-gray-900 drop-shadow-sm sm:text-4xl lg:text-[2.4rem] xl:text-[2.6rem]">
              Get Your Hair Back –{" "}
              <span className="text-red-600">98% Proven Results!</span>
              <br />
              Book a free Hair Analysis Today
            </h1>

            <p className="mt-4 max-w-xl text-base text-gray-800 drop-shadow-sm sm:text-lg lg:text-xl">
              Scientifically proven hair regrowth treatments trusted by{" "}
              <span className="font-semibold text-gray-900">
                10,000+ happy clients
              </span>
              .
            </p>

            {/* Call now button */}
            <a
              href="tel:9047466900"
              onClick={() => {
                if (
                  typeof window !== "undefined" &&
                  (window as any).gtag
                ) {
                  (window as any).gtag("event", "conversion", {
                    send_to: "AW-17539102170/ZM3nCKv2ypYbENrrpatB",
                  });
                }
              }}
              className="mt-6 pulse-effect-btn"
            >
              <svg
                className="phone-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
              <span>Call +91 9047466900</span>
            </a>
          </div>

          {/* Right form card */}
          <section id="form">
          <div className="flex justify-center lg:justify-end">
            <div className="w-full max-w-md rounded-2xl bg-black/60 p-6 shadow-2xl ring-1 ring-white/10 backdrop-blur-md max-[470px]:mb-10 sm:p-7">
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Row 1: Name + Email */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full rounded-md border border-white/30 bg-white/10 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/70 focus:border-white/60 focus:ring-1 focus:ring-white/30"
                    required
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full rounded-md border border-white/30 bg-white/10 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/70 focus:border-white/60 focus:ring-1 focus:ring-white/30"
                    required
                  />
                </div>

                {/* Row 2: Phone + Date */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <input
                    type="tel"
                    name="phone"
                    pattern="[0-9]{10}"
                    placeholder="Your Phone Number"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full rounded-md border border-white/30 bg-white/10 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/70 focus:border-white/60 focus:ring-1 focus:ring-white/30"
                    required
                  />
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    className="w-full rounded-md border border-white/30 bg-white/10 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/70 focus:border-white/60 focus:ring-1 focus:ring-white/30 [color-scheme:dark]"
                    placeholder="Select Date"
                  />
                </div>

                {/* Row 3: Time + Treatment */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <select
                    name="time"
                    value={formData.time}
                    onChange={handleInputChange}
                    className="w-full rounded-md border border-white/30 bg-white/10 px-4 py-3 text-sm text-white outline-none transition focus:border-white/60 focus:ring-1 focus:ring-white/30 [&>option]:bg-gray-900 [&>option]:text-white"
                  >
                    <option value="">Select Time</option>
                    <option value="09:00 AM">09:00 AM</option>
                    <option value="10:00 AM">10:00 AM</option>
                    <option value="11:00 AM">11:00 AM</option>
                    <option value="12:00 PM">12:00 PM</option>
                    <option value="01:00 PM">01:00 PM</option>
                    <option value="02:00 PM">02:00 PM</option>
                    <option value="03:00 PM">03:00 PM</option>
                    <option value="04:00 PM">04:00 PM</option>
                    <option value="05:00 PM">05:00 PM</option>
                    <option value="06:00 PM">06:00 PM</option>
                  </select>
                  <select
                    name="concern"
                    value={formData.concern}
                    onChange={handleInputChange}
                    className="w-full rounded-md border border-white/30 bg-white/10 px-4 py-3 text-sm text-white outline-none transition focus:border-white/60 focus:ring-1 focus:ring-white/30 [&>option]:bg-gray-900 [&>option]:text-white"
                  >
                    <option value="">Select Treatment</option>
                    <option value="Hair Loss">Hair Loss</option>
                    <option value="Baldness">Baldness</option>
                    <option value="Hair Thinning">Hair Thinning</option>
                    <option value="Alopecia Areata">Alopecia Areata</option>
                    <option value="Receding Hairline">Receding Hairline</option>
                    <option value="Genetic Hair Loss">Genetic Hair Loss</option>
                  </select>
                </div>

                {/* Row 4: Captcha */}
                <div className="flex flex-wrap items-center gap-2 sm:flex-nowrap sm:gap-3">
                  <div className="flex items-center gap-2">
                    <span
                      className="select-none rounded-md bg-white/20 px-3 py-2.5 font-mono text-xs font-bold tracking-[0.2em] text-white sm:px-4 sm:text-base sm:tracking-[0.3em]"
                      style={{ userSelect: "none" }}
                    >
                      {captcha}
                    </span>
                    <button
                      type="button"
                      onClick={generateCaptcha}
                      className="flex flex-shrink-0 items-center justify-center rounded-full p-1 text-white/70 transition hover:text-white"
                      aria-label="Refresh captcha"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="23 4 23 10 17 10"></polyline>
                        <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path>
                      </svg>
                    </button>
                  </div>
                  <input
                    type="text"
                    placeholder="Enter Captcha"
                    value={captchaInput}
                    onChange={(e) => setCaptchaInput(e.target.value)}
                    className="min-w-0 flex-1 rounded-md border border-white/30 bg-white/10 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/70 focus:border-white/60 focus:ring-1 focus:ring-white/30"
                    required
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-2 w-full rounded-lg bg-[#ea2629] cursor-pointer px-4 py-3.5 text-base font-bold text-white shadow-lg transition hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Submitting..." : "Book An Appointment"}
                </button>

                <input type="hidden" name="pageUrl" value={currentPageUrl} />
              </form>
            </div>
          </div>
          </section>
        </div>

        {/* Bottom red strip - Marquee */}
        <div className="absolute bottom-0 left-0 right-0 z-10 bg-red-600/95 backdrop-blur-sm">
          <div className="marquee-container py-3">
            <div className="marquee-content">
              {/* Original set */}
              <span className="mx-3 inline-flex items-center text-lg font-bold text-white sm:text-xl md:text-2xl lg:text-3xl">
                <MedalIcon />
                Regain Your Hair, Regain Your Confidence! Book a Free Consultation Today!
                <span className="mx-3 text-yellow-300">|</span>
              </span>

              <span className="mx-3 inline-flex items-center text-lg font-bold text-white sm:text-xl md:text-2xl lg:text-3xl">
                <TrophyIcon />
                Scientifically Proven Results! 98% Success Rate!
                <span className="mx-3 text-yellow-300">|</span>
              </span>

              <span className="mx-3 inline-flex items-center text-lg font-bold text-white sm:text-xl md:text-2xl lg:text-3xl">
                <StarIcon />
                10,000+ Happy Clients! Permanent Hair Regrowth!
                <span className="mx-3 text-yellow-300">|</span>
              </span>

              <span className="mx-3 inline-flex items-center text-lg font-bold text-white sm:text-xl md:text-2xl lg:text-3xl">
                <PhoneIcon />
                Call Now: +91 9047466900 - Free Hair Analysis!
                <span className="mx-3 text-yellow-300">|</span>
              </span>

              {/* Duplicate set for seamless loop */}
              <span className="mx-3 inline-flex items-center text-lg font-bold text-white sm:text-xl md:text-2xl lg:text-3xl">
                <MedalIcon />
                Regain Your Hair, Regain Your Confidence! Book a Free Consultation Today!
                <span className="mx-3 text-yellow-300">|</span>
              </span>

              <span className="mx-3 inline-flex items-center text-lg font-bold text-white sm:text-xl md:text-2xl lg:text-3xl">
                <TrophyIcon />
                Scientifically Proven Results! 98% Success Rate!
                <span className="mx-3 text-yellow-300">|</span>
              </span>

              <span className="mx-3 inline-flex items-center text-lg font-bold text-white sm:text-xl md:text-2xl lg:text-3xl">
                <StarIcon />
                10,000+ Happy Clients! Permanent Hair Regrowth!
                <span className="mx-3 text-yellow-300">|</span>
              </span>

              <span className="mx-3 inline-flex items-center text-lg font-bold text-white sm:text-xl md:text-2xl lg:text-3xl">
                <PhoneIcon />
                Call Now: +91 9047466900 - Free Hair Analysis!
                <span className="mx-3 text-yellow-300">|</span>
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}