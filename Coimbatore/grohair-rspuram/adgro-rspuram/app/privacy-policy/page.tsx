"use client";

import GrohairFooter from "@/components/newfooter";
import { ThankHeader } from "@/components/thankheader";
import type { SVGProps } from "react";

const PRIMARY = "#e9262b";
const DARK = "#2b2829";

function CheckIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`h-5 w-5 ${props.className ?? ""}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.3}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 13l4 4L19 7" />
    </svg>
  );
}

export default function PrivacyPolicy() {
  return (
    <>
      <ThankHeader />
         <style jsx global>{`
            @import url("https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap");
          `}</style>
    <section className="min-h-screen bg-white px-4 py-8 mt-20 max-[470px]:mt-14 text-[15px] text-[#2b2829] sm:px-6 lg:px-8"style={{ fontFamily: "'Outfit', sans-serif" }}>
      <div className="mx-auto max-w-5xl lg:max-w-6xl">
        {/* Header */}
        <header className="privacy-header text-center pb-6 sm:pb-8 border-b-2 border-[#f0f0f0]">
          <h1 className="privacy-title relative inline-block text-3xl font-bold sm:text-4xl lg:text-[2.5rem]">
            Privacy Policy
            <span className="pointer-events-none absolute inset-x-0 -bottom-2 mx-auto block h-1 w-20 rounded bg-[#e9262b]" />
          </h1>
          <p className="privacy-subtitle mx-auto mt-4 max-w-3xl text-sm text-[#666] sm:text-base">
            Advanced GroHair is committed to protecting your privacy and
            ensuring the security of your personal information.
          </p>
        </header>

        {/* Content card */}
        <div className="mt-8 rounded-xl bg-white p-5 shadow-[0_5px_15px_rgba(0,0,0,0.05)] sm:p-7 lg:p-8">
          {/* Section 1 */}
          <section className="mb-10">
            <h2 className="mb-4 inline-block border-b-2 border-[#e9262b] pb-1 text-xl font-semibold text-[#e9262b] sm:text-[1.3rem]">
              Our Commitment to You
            </h2>
            <p className="mb-4">
              At Advanced GroHair, we understand the importance of your privacy
              and are committed to protecting your personal information with the
              same care and dedication we apply to restoring your hair.
            </p>

            <div className="my-6 rounded-r-md border-l-4 border-[#e9262b] bg-[#f9f9f9] p-4 sm:p-5">
              <p>
                <strong>
                  &quot;No Matter How You Lost Them, We Will Bring Your Hair
                  Back&quot;
                </strong>{" "}
                - Right here in Coimbatore, Advanced GroHair offers proven hair
                loss solutions to help you regain your confidence.
              </p>
            </div>

            <p>
              No matter the cause, our experienced trichologists have the
              expertise to bring your hair back. We don&apos;t believe in a
              one-size-fits-all approach. Our trichologists analyze your hair
              and scalp to create a customized treatment plan designed to
              achieve your desired hair goals.
            </p>
          </section>

          {/* Section 2 */}
          <section className="mb-10">
            <h2 className="mb-4 inline-block border-b-2 border-[#e9262b] pb-1 text-xl font-semibold text-[#e9262b] sm:text-[1.3rem]">
              Informations Collection &amp; Use
            </h2>
            <p>
              We collect information that helps us provide you with the best
              possible hair restoration experience:
            </p>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {[
                { number: "10,000+", label: "Happy Customers" },
                { number: "90%", label: "Healthy Hair Growth" },
                { number: "96%", label: "Decrease in Dandruff" },
                { number: "93%", label: "Decrease in Hair Fall" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="stat-item rounded-lg bg-[#f9f9f9] p-5 text-center shadow-[0_3px_10px_rgba(0,0,0,0.05)]"
                >
                  <div className="stat-number mb-1 text-3xl font-bold text-[#e9262b] sm:text-[2rem]">
                    {stat.number}
                  </div>
                  <div className="stat-label text-sm font-medium text-[#2b2829]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-6">
              Advanced GroHair hair rejuvenation solutions are powered by years
              of research and cutting-edge technology, ensuring you see the
              results you desire.
            </p>
          </section>

          {/* Section 3 */}
          <section className="mb-10">
            <h2 className="mb-4 inline-block border-b-2 border-[#e9262b] pb-1 text-xl font-semibold text-[#e9262b] sm:text-[1.3rem]">
              Why Advanced GroHair Protects Your Data
            </h2>
            <p className="mb-5">
              We&apos;re at the forefront of hair restoration, committed to
              changing lives. Don&apos;t settle for mere treatments; anticipate
              transformations. We&apos;re not just about fixing hair loss;
              we&apos;re here to restore your confidence and make your dream
              hair a reality.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  title: "2000+ Hair Transformations",
                  text: "Proven track record of successful treatments",
                },
                {
                  title: "Board Certified Experts",
                  text: "Specialists you can trust with your information",
                },
                {
                  title: "24/7 Support",
                  text: "Always available to address your concerns",
                },
                {
                  title: "No Cost EMI",
                  text: "Transparent financial options with privacy protection",
                },
                {
                  title: "100+ Clinics Nationwide",
                  text: "Consistent privacy standards across all locations",
                },
              ].map((feature) => (
                <div key={feature.title} className="flex items-start gap-3">
                  <div className="mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#e9262b]">
                    <CheckIcon />
                  </div>
                  <div>
                    <strong className="text-[0.98rem]">{feature.title}</strong>
                    <p className="text-sm text-[#444]">{feature.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Section 4 */}
          <section className="mb-10">
            <h2 className="mb-4 inline-block border-b-2 border-[#e9262b] pb-1 text-xl font-semibold text-[#e9262b] sm:text-[1.3rem]">
              How We Handle Your Health Information
            </h2>
            <p className="mb-4">
              We tackle your toughest hair concerns with the utmost respect for
              your privacy:
            </p>

            <div className="grid gap-5 sm:grid-cols-2">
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
                  className="rounded-lg border-l-4 border-[#e9262b] bg-[#f9f9f9] p-4"
                >
                  <h4 className="mb-2 text-[1.05rem] font-semibold text-[#2b2829]">
                    {service.title}
                  </h4>
                  <p className="text-sm text-[#444]">{service.text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 5 */}
          <section className="mb-10">
            <h2 className="mb-4 inline-block border-b-2 border-[#e9262b] pb-1 text-xl font-semibold text-[#e9262b] sm:text-[1.3rem]">
              Data Security Measures
            </h2>
            <p className="mb-4">
              Your personal and health information is protected with
              enterprise-grade security measures, including:
            </p>
            <ul className="ml-5 list-disc space-y-2 text-sm sm:text-[0.98rem]">
              <li>Encrypted data transmission and storage</li>
              <li>Regular security audits and updates</li>
              <li>Limited access to authorized personnel only</li>
              <li>Secure payment processing systems</li>
              <li>Compliance with healthcare privacy regulations</li>
            </ul>
          </section>

          {/* Section 6 */}
          <section className="mb-4">
            <h2 className="mb-4 inline-block border-b-2 border-[#e9262b] pb-1 text-xl font-semibold text-[#e9262b] sm:text-[1.3rem]">
              Your Rights &amp; Choices
            </h2>
            <p className="mb-4">
              You have control over your personal information, including:
            </p>
            <ul className="ml-5 list-disc space-y-2 text-sm sm:text-[0.98rem]">
              <li>Access to your personal data we hold</li>
              <li>Correction of inaccurate information</li>
              <li>Opt-out of marketing communications</li>
              <li>Request deletion of your data where applicable</li>
              <li>Withdraw consent for data processing</li>
            </ul>
          </section>
        </div>
      </div>
    </section>
    <GrohairFooter />
    </>
  );
}
