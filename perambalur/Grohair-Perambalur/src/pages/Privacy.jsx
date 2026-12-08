import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, Mail, Globe } from "lucide-react";

import PageHero from "../components/PageHero";
import Button from "../components/Button";
import { clinic } from "../data/site";
import useGtmPageview from "../hooks/useGtmPageview";

export default function Privacy() {
  useGtmPageview("Privacy");
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = hash.replace(/^#/, "");
    // Defer so Layout's scroll-to-top runs first, then we scroll to the section.
    const t = setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
    return () => clearTimeout(t);
  }, [hash]);

  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy & Terms"
        description={`How ${clinic.shortName} — ${clinic.city} collects, uses and protects your information, and the terms under which we offer our services at ${clinic.domain}.`}
      />

      <section className="section">
        <div className="container-px mx-auto max-w-5xl lg:grid lg:grid-cols-[220px_1fr] lg:items-start lg:gap-12">
          <TableOfContents />

          <article className="space-y-14 text-[15px] leading-relaxed text-ink-700">
            {/* PRIVACY POLICY */}
            <Section id="privacy-policy" title="Privacy Policy">
              <P>
                {clinic.shortName} - {clinic.city} abides to maintain privacy
                and this applies to all the information collected from you or
                published on our website{" "}
                <a
                  href={clinic.website}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-brand-600 hover:underline"
                >
                  {clinic.domain}
                </a>
                . We will not unless required by law, use or share the
                information with external or third parties. Privacy policy
                applies to the collection, storage and usage of all information
                from {clinic.shortName} - {clinic.city}. By using the services
                of this website, you agree to the terms and conditions of the{" "}
                {clinic.shortName} - {clinic.city}.
              </P>
              <P>
                Our privacy policy and terms &amp; conditions are subject to
                changes and revisions. So kindly review the policy periodically.
              </P>
            </Section>

            {/* TERMS AND CONDITIONS */}
            <Section id="terms-and-conditions" title="Terms and Conditions">
              <P>
                Kindly go through the terms and conditions of{" "}
                {clinic.shortName} - {clinic.city} before using website or
                mobile application or avail the services offered by us. The
                terms 'you', 'your', 'user' refers to all registered and
                unregistered using services from {clinic.shortName} -{" "}
                {clinic.city}, {clinic.city}.
              </P>

              <UL>
                <li>
                  User should be at least 17 years old or using the services
                  under the supervision of a parent or guardian, who then will
                  be the recipient of the Terms and Conditions.
                </li>
                <li>
                  The content of this application is for general purpose only
                  and is subject to change without notice. It is hereby informed
                  that all the content provided by {clinic.shortName} -{" "}
                  {clinic.city}, {clinic.city} are strictly for information
                  purpose only and must not be used as an alternate for
                  emergency medical care.
                </li>
              </UL>

              <H3 id="data-privacy">Data and Privacy</H3>
              <UL>
                <li>
                  To have access to {clinic.shortName} - {clinic.city} website
                  and mobile application, one must register in the mobile
                  application, which includes providing personal information
                  like name, contact, email id, gender, data of birth.
                </li>
                <li>
                  {clinic.shortName} - {clinic.city} have full access to
                  information provided by the user for further communication or
                  analytics. The collected information will be used only for the
                  improvement of service quality or develop better services.
                </li>
                <li>
                  {clinic.shortName} - {clinic.city} shall not, unless required
                  by law, use or share the information to external or third
                  parties.
                </li>
                <li>
                  Users are responsible for the accuracy of the information
                  provided in the website or mobile application.{" "}
                  {clinic.shortName} - {clinic.city} reserves the right to
                  discontinue the services of the user if the information
                  provided are inaccurate or incomplete or not true.
                </li>
                <li>
                  Users are requested not to share his/her credentials of the
                  website or mobile application. User is responsible to maintain
                  the confidentiality of his/her account details. User shall
                  immediately notify {clinic.shortName} - {clinic.city} for any
                  actual or suspected or unauthorized activity in his/her
                  account. However, {clinic.shortName} - {clinic.city} is not
                  liable for losses from any method of unauthorized access if
                  you lose your login credentials or otherwise compromised.
                </li>
                <li>
                  If user provides his/her access to third party, he/she is
                  responsible for all activities done by the person.{" "}
                  {clinic.shortName} - {clinic.city} is not liable for any loss
                  or compromise from the user side.
                </li>
                <li>
                  Users are required keep the profile updated in case of change
                  in mobile number or email to avail the services of website and
                  mobile application without hindrance.
                </li>
                <li>
                  Registering in the website or mobile application is a must for
                  an user to book appointment (Clinic visit or Video
                  consultation) or be updated through the notifications and
                  blogs in the mobile application. The user will able to chat
                  with Doctor only after completing his/her first appointment
                  with the Doctor.
                </li>
                <li>
                  Any update/instruction about the appointments and services
                  respectively will be notified to the user through the mobile
                  application. However, any reminder related to the procedure
                  are additional part of the service and {clinic.shortName} -{" "}
                  {clinic.city} is not liable if the reminder is undelivered or
                  delivered late for any reason despite the best efforts and
                  would request the user to keep himself/herself monitored based
                  on Doctor's instructions.
                </li>
              </UL>

              <H3 id="telemedicine">Telemedicine</H3>
              <UL>
                <li>
                  The services shall be provided to you via audio/video
                  consultation. Please ensure that you are equipped with proper
                  video conference equipment and internet connectivity as
                  mentioned. In case of inadequate video conference equipment,
                  technical error or defective internet connectivity,{" "}
                  {clinic.shortName} - {clinic.city} reserves the right to
                  reschedule or cancel your appointment.
                </li>
                <li>
                  You understand and acknowledge that there will not be any
                  physical examination involved and the consultation services
                  shall be provided through video only.
                </li>
                <li>
                  Video consultation from the doctor to subject to his/her
                  availability and confirmation or changes will be notified
                  through the mobile application.
                </li>
                <li>
                  The opinion delivered by the doctor shall solely be based on
                  the verbal communication between the concerned doctor and the
                  patient and the reports and other information provided by you
                  during the online consultation.
                </li>
                <li>
                  In case the patient misses or cancels the appointment, he/she
                  shall not be entitled to any refund.
                </li>
                <li>
                  Online consultation services of {clinic.shortName} -{" "}
                  {clinic.city} are not meant in any way for emergency
                  conditions. It is advised to take the patient to the nearest
                  hospital in such cases.
                </li>
                <li>
                  {clinic.shortName} - {clinic.city} reserve the right to ask
                  for confirmation of identification when required. Failing
                  which {clinic.shortName} - {clinic.city} have the right to
                  cancel the consultation without refund.
                </li>
                <li>
                  {clinic.shortName} - {clinic.city} reserves the rights to
                  change or revise the pricing structure at any time, without
                  prior notification.
                </li>
              </UL>

              <H3 id="payments">Payments</H3>
              <UL>
                <li>
                  Online payments are done through our trusted gateway partners.{" "}
                  {clinic.shortName} - {clinic.city}, however, is not liable in
                  case of incorrect input (card details) or unauthorized access
                  from the user side.
                </li>
                <li>
                  {clinic.shortName} - {clinic.city} shall not take
                  responsibility for 1) Incomplete transaction, 2) Transaction
                  failure from user or bank side, 3) Decline due to unauthorized
                  attempt or transaction 4) Any other failure from user side.
                </li>
                <li>
                  All payment or refund related queries are handled by{" "}
                  {clinic.shortName} - {clinic.city} Support team only.{" "}
                  {clinic.shortName} - {clinic.city} is not associated with any
                  third party or external support for payment related queries.
                </li>
              </UL>

              <H3 id="content-copyrights">Content and Copyrights</H3>
              <UL>
                <li>
                  All the contents in website and mobile application are
                  copyrighted {clinic.shortName} - {clinic.city} only. Any
                  sharing or copying of the same for commercial purpose will be
                  a violation of copyrights and {clinic.shortName} -{" "}
                  {clinic.city} reserves the right to take action accordingly.
                </li>
                <li>
                  Users acknowledge and agree not to share or upload the content
                  of the website or application without obtaining the permission
                  of {clinic.shortName} - {clinic.city}.
                </li>
                <li>
                  This services from {clinic.shortName} - {clinic.city} should
                  not be used in any way that can harm an individual, invade
                  another's privacy, breach laws or regulations, hinders the
                  functioning of the same.
                </li>
                <li>
                  Users agree to provide fullest co-operation to{" "}
                  {clinic.shortName} - {clinic.city} to resolve any queries or
                  issues from user or hospital side.
                </li>
                <li>
                  User agrees to not hold {clinic.shortName} - {clinic.city},
                  their representative, partners for loss, damage from user side
                  or infringement from his/her account. If notified by{" "}
                  {clinic.shortName} - {clinic.city} in such events, you agree
                  to provide complete co-operation to {clinic.shortName} -{" "}
                  {clinic.city}.
                </li>
                <li>
                  {clinic.shortName} - {clinic.city} may maintain temporary or
                  permanent cookies. User have full permission to accept or
                  refuse the usage of cookies by configuring your browser.{" "}
                  {clinic.shortName} - {clinic.city} recommend the user to
                  manage your browser configuration accordingly.
                </li>
                <li>
                  By using the services of {clinic.shortName} - {clinic.city},
                  you are bound to all the terms and conditions of{" "}
                  {clinic.shortName} - {clinic.city} and subject to our privacy
                  policy.
                </li>
                <li>
                  No term or condition will be compromised for any individual in
                  any case, unless authorized by {clinic.shortName} -{" "}
                  {clinic.city}.
                </li>
                <li>
                  {clinic.shortName} - {clinic.city} reserves the right to
                  modify or terminate any of the above terms and conditions,
                  without notice, any time.
                </li>
                <li>
                  All the terms and conditions represent an agreement between
                  the user and the {clinic.shortName} - {clinic.city}. By
                  proceeding further, you confirm that you have read, understood
                  and agree to all terms and conditions.
                </li>
              </UL>
            </Section>

            {/* CONTACT */}
            <Section title="For further queries">
              <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
                <div className="flex flex-1 items-center gap-3 rounded-2xl bg-white p-5 ring-1 ring-ink-100">
                  <span className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
                    <Globe className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-500">
                      Website
                    </div>
                    <a
                      href={clinic.website}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-medium text-ink-800 hover:text-brand-600"
                    >
                      {clinic.domain}
                    </a>
                  </div>
                </div>
                <div className="flex flex-1 items-center gap-3 rounded-2xl bg-white p-5 ring-1 ring-ink-100">
                  <span className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-500">
                      Email
                    </div>
                    <a
                      href={`mailto:${clinic.email}`}
                      className="text-sm font-medium text-ink-800 hover:text-brand-600"
                    >
                      {clinic.email}
                    </a>
                  </div>
                </div>
              </div>
            </Section>
          </article>

          <div className="mt-14 flex flex-wrap items-center justify-center gap-3 lg:col-span-2">
            <Button to="/" variant="secondary">
              Return Home
            </Button>
            <Link
              to="/Contact"
              className="btn-base text-ink-700 hover:text-brand-600"
            >
              Contact us
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

/* ----------------------------- helpers ----------------------------- */

function Section({ id, title, children }) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="text-2xl font-semibold tracking-tight text-ink-900 sm:text-3xl">
        {title}
      </h2>
      <div className="mt-5 space-y-4">{children}</div>
    </section>
  );
}

function H3({ id, children }) {
  return (
    <h3
      id={id}
      className="mt-8 scroll-mt-24 text-lg font-semibold tracking-tight text-ink-900"
    >
      {children}
    </h3>
  );
}

const TOC_LINKS = [
  { id: "privacy-policy", label: "Privacy Policy" },
  {
    id: "terms-and-conditions",
    label: "Terms and Conditions",
    children: [
      { id: "data-privacy", label: "Data & Privacy" },
      { id: "telemedicine", label: "Telemedicine" },
      { id: "payments", label: "Payments" },
      { id: "content-copyrights", label: "Content & Copyrights" },
    ],
  },
];

const TOC_IDS = TOC_LINKS.flatMap((link) => [
  link.id,
  ...(link.children?.map((c) => c.id) ?? []),
]);

function useActiveSection(ids) {
  const [activeId, setActiveId] = useState(ids[0]);

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-96px 0px -70% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids]);

  return activeId;
}

function TableOfContents() {
  const activeId = useActiveSection(TOC_IDS);

  return (
    <nav
      aria-label="On this page"
      className="relative mb-10 overflow-hidden rounded-2xl bg-white p-5 shadow-[0_1px_2px_rgba(15,15,20,0.04),0_8px_24px_-12px_rgba(15,15,20,0.10)] ring-1 ring-ink-100 lg:sticky lg:top-24 lg:mb-0 lg:self-start"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-0.5 bg-brand-gradient"
      />
      <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-400">
        On this page
      </div>
      <ul className="mt-4 space-y-0.5 text-sm">
        {TOC_LINKS.map((link) => (
          <li key={link.id}>
            <a
              href={`#${link.id}`}
              aria-current={activeId === link.id ? "true" : undefined}
              className={`block rounded-lg border-l-2 py-1.5 pl-3 pr-2.5 font-medium transition-all duration-200 ${
                activeId === link.id
                  ? "border-brand-500 bg-brand-50 text-brand-700"
                  : "border-transparent text-ink-800 hover:bg-ink-50 hover:text-brand-600"
              }`}
            >
              {link.label}
            </a>
            {link.children && (
              <ul className="mt-0.5 ml-3 space-y-0.5 border-l border-ink-100 pl-3.5">
                {link.children.map((child) => (
                  <li key={child.id}>
                    <a
                      href={`#${child.id}`}
                      aria-current={activeId === child.id ? "true" : undefined}
                      className={`block rounded-lg py-1.5 px-2.5 text-[13px] transition-all duration-200 ${
                        activeId === child.id
                          ? "bg-brand-50 font-medium text-brand-700"
                          : "text-ink-500 hover:bg-ink-50 hover:text-brand-600"
                      }`}
                    >
                      {child.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}

function P({ children }) {
  return <p className="text-[15px] leading-relaxed text-ink-700">{children}</p>;
}

function UL({ children }) {
  const items = Array.isArray(children) ? children : [children];
  return (
    <ul className="ml-1 space-y-3 text-[15px] leading-relaxed text-ink-700">
      {items.map((c, i) => (
        <li key={i} className="flex items-start gap-3">
          <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-brand-500" />
          <span>{c?.props?.children ?? c}</span>
        </li>
      ))}
    </ul>
  );
}
