import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Shield, FileText, ChevronRight, ArrowLeft, Mail, Globe, Phone } from 'lucide-react'
import PageMeta from '../components/PageMeta'
import { clinicInfo } from '../data/siteData'

const TABS = [
  { id: 'privacy', label: 'Privacy Policy', icon: Shield },
  { id: 'terms', label: 'Terms & Conditions', icon: FileText },
]

const TERMS_SECTIONS = [
  {
    id: 'data',
    label: 'Data & Privacy',
    heading: 'Data and Privacy',
    items: [
      'To have access to Advanced GroHair & GloSkin — Namakkal website and mobile application, one must register, which includes providing personal information like name, contact, email id, gender, date of birth.',
      'Advanced GroHair & GloSkin — Namakkal has full access to information provided by the user for further communication or analytics. The collected information will be used only for the improvement of service quality or to develop better services.',
      'Advanced GroHair & GloSkin — Namakkal shall not, unless required by law, use or share the information with external or third parties.',
      'Users are responsible for the accuracy of the information provided. Advanced GroHair & GloSkin — Namakkal reserves the right to discontinue services if the information provided is inaccurate, incomplete, or untrue.',
      'Users are requested not to share their credentials. User is responsible to maintain the confidentiality of their account details. User shall immediately notify Advanced GroHair & GloSkin — Namakkal for any actual or suspected unauthorized activity.',
      'If a user provides access to a third party, they are responsible for all activities done by that person. Advanced GroHair & GloSkin — Namakkal is not liable for any loss or compromise from the user side.',
      'Users are required to keep their profile updated in case of change in mobile number or email.',
      'Registering is required to book appointments or be updated through notifications.',
      'Any update or instruction about appointments will be notified to the user through the mobile application. Advanced GroHair & GloSkin — Namakkal is not liable if a reminder is undelivered for any reason.',
    ],
  },
  {
    id: 'telemedicine',
    label: 'Telemedicine',
    heading: 'Telemedicine',
    items: [
      'Services shall be provided via audio/video consultation. Please ensure proper video conference equipment and internet connectivity. Advanced GroHair & GloSkin — Namakkal reserves the right to reschedule or cancel appointments in case of technical issues.',
      'There will be no physical examination involved — consultation services are through video only.',
      'Video consultation is subject to doctor availability; changes will be notified through the mobile application.',
      "The doctor's opinion is solely based on verbal communication and the reports/information provided during the online consultation.",
      'If the patient misses or cancels the appointment, they shall not be entitled to any refund.',
      'Online consultation services are not for emergency conditions. Please take the patient to the nearest hospital in such cases.',
      'Advanced GroHair & GloSkin — Namakkal reserves the right to ask for confirmation of identification when required. Failing which, the consultation may be cancelled without refund.',
      'Advanced GroHair & GloSkin — Namakkal reserves the right to change or revise the pricing structure at any time without prior notification.',
    ],
  },
  {
    id: 'payments',
    label: 'Payments',
    heading: 'Payments',
    items: [
      'Online payments are done through trusted gateway partners. Advanced GroHair & GloSkin — Namakkal is not liable for incorrect input or unauthorized access from the user side.',
      'Advanced GroHair & GloSkin — Namakkal shall not take responsibility for: 1) Incomplete transactions, 2) Transaction failure from user or bank side, 3) Declines due to unauthorized attempts, 4) Any other failure from the user side.',
      'All payment or refund related queries are handled by Advanced GroHair & GloSkin — Namakkal support team only.',
    ],
  },
  {
    id: 'content',
    label: 'Content & Copyrights',
    heading: 'Content and Copyrights',
    items: [
      'All content on the website and mobile application is copyrighted by Advanced GroHair & GloSkin — Namakkal. Any sharing or copying for commercial purposes is a violation of copyrights.',
      "Users agree not to share or upload the content without obtaining permission from Advanced GroHair & GloSkin — Namakkal.",
      "Services should not be used in any way that can harm an individual, invade another's privacy, breach laws, or hinder the functioning of the same.",
      'Users agree to provide full co-operation to Advanced GroHair & GloSkin — Namakkal to resolve any queries or issues.',
      'Advanced GroHair & GloSkin — Namakkal may maintain temporary or permanent cookies. Users have full permission to accept or refuse cookies by configuring their browser.',
      'By using the services of Advanced GroHair & GloSkin — Namakkal, you are bound to all terms and conditions and subject to our privacy policy.',
      'No term or condition will be compromised for any individual unless authorized by Advanced GroHair & GloSkin — Namakkal.',
      'Advanced GroHair & GloSkin — Namakkal reserves the right to modify or terminate any of the above terms and conditions without notice.',
      'All terms and conditions represent an agreement between the user and Advanced GroHair & GloSkin — Namakkal. By proceeding, you confirm that you have read, understood and agree to all terms and conditions.',
    ],
  },
]

const TAB_ROUTES = { privacy: '/privacy-policy', terms: '/terms' }

export default function PrivacyPolicy({ defaultTab = 'privacy' }) {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState(defaultTab)
  const [activeSection, setActiveSection] = useState('intro')

  function switchTab(id) {
    setActiveTab(id)
    navigate(TAB_ROUTES[id], { replace: true })
  }

  return (
    <>
      <PageMeta
        title="Privacy Policy & Terms — Advanced GroHair & GloSkin"
        description="How Advanced GroHair & GloSkin collects, uses and protects your information, and the terms under which we offer our services."
      />

      {/* Header */}
      <section className="relative overflow-hidden bg-white">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 left-1/2 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-brand-500/10 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-48 w-64 rounded-full bg-rose-100/40 blur-3xl" />
        </div>
        <div className="container-px relative flex flex-col items-center pb-12 pt-14 text-center lg:pt-20">
          <nav className="mb-8 flex items-center gap-1.5 text-[12px] uppercase tracking-[0.2em] text-ink-400">
            <Link to="/" className="hover:text-ink-900">Home</Link>
            <ChevronRight size={12} />
            <span className="text-ink-700">Privacy &amp; Terms</span>
          </nav>
          <span className="chip mb-5 inline-flex">Legal</span>
          <h1 className="text-[28px] font-bold leading-tight tracking-tight text-ink-900 sm:text-[36px]">
            Privacy Policy &amp; Terms
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-ink-500">
            How Advanced GroHair &amp; GloSkin — Namakkal collects, uses and protects your
            information, and the terms under which we offer our services.
          </p>

          {/* Tab switcher */}
          <div className="mt-8 flex items-center gap-2 rounded-full border border-ink-100 bg-ink-50 p-1">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => switchTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-medium transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-brand-500 text-white shadow-sm'
                    : 'text-ink-600 hover:text-ink-900'
                }`}
              >
                <tab.icon size={14} />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Privacy Policy Tab */}
      {activeTab === 'privacy' && (
        <section className="container-px pb-24">
          <div className="mx-auto max-w-3xl">
            <div className="rounded-3xl border border-ink-100 bg-white p-8 shadow-soft lg:p-12">
              <div className="mb-8 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-500">
                  <Shield size={20} className="text-white" />
                </span>
                <h2 className="text-[22px] font-bold text-ink-900">Privacy Policy</h2>
              </div>
              <div className="space-y-5 text-[15px] leading-relaxed text-ink-600">
                <p>
                  Advanced GroHair &amp; GloSkin — Namakkal abides to maintain privacy and this
                  applies to all the information collected from you or published on our website{' '}
                  <span className="font-medium text-brand-600">adgrohairnamakkal.com</span>. We will not,
                  unless required by law, use or share the information with external or third parties.
                </p>
                <p>
                  Privacy policy applies to the collection, storage and usage of all information from
                  Advanced GroHair &amp; GloSkin — Namakkal. By using the services of this
                  website, you agree to the terms and conditions of Advanced GroHair &amp; GloSkin —
                  Namakkal.
                </p>
                <p>
                  Our privacy policy and terms &amp; conditions are subject to changes and revisions.
                  So kindly review the policy periodically.
                </p>
              </div>
            </div>
            <ContactCard />
          </div>
        </section>
      )}

      {/* Terms & Conditions Tab */}
      {activeTab === 'terms' && (
        <section className="container-px pb-24">
          <div className="mx-auto max-w-4xl">
            <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
              {/* Sidebar */}
              <aside className="lg:sticky lg:top-24 lg:self-start">
                <div className="rounded-2xl border border-ink-100 bg-white p-4 shadow-soft">
                  <p className="mb-3 px-2 text-[10px] font-bold uppercase tracking-[0.2em] text-ink-400">
                    On this page
                  </p>
                  <nav className="space-y-1">
                    <button
                      onClick={() => setActiveSection('intro')}
                      className={`w-full rounded-xl px-3 py-2 text-left text-[13px] transition-colors ${
                        activeSection === 'intro'
                          ? 'bg-brand-50 font-semibold text-brand-700'
                          : 'text-ink-600 hover:bg-ink-50 hover:text-ink-900'
                      }`}
                    >
                      Terms and Conditions
                    </button>
                    {TERMS_SECTIONS.map((s) => (
                      <button
                        key={s.id}
                        onClick={() => setActiveSection(s.id)}
                        className={`w-full rounded-xl px-3 py-2 text-left text-[13px] transition-colors ${
                          activeSection === s.id
                            ? 'bg-brand-50 font-semibold text-brand-700'
                            : 'text-ink-600 hover:bg-ink-50 hover:text-ink-900'
                        }`}
                      >
                        — {s.label}
                      </button>
                    ))}
                  </nav>
                </div>
              </aside>

              {/* Content */}
              <div className="space-y-6">
                <div className={`rounded-3xl border border-ink-100 bg-white p-8 shadow-soft transition-all ${activeSection === 'intro' ? 'ring-2 ring-brand-200' : ''}`}>
                  <div className="mb-5 flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-500">
                      <FileText size={18} className="text-white" />
                    </span>
                    <h2 className="text-[20px] font-bold text-ink-900">Terms and Conditions</h2>
                  </div>
                  <div className="space-y-4 text-[14.5px] leading-relaxed text-ink-600">
                    <p>
                      Kindly go through the terms and conditions of Advanced GroHair &amp; GloSkin —
                      Namakkal before using the website or mobile application or availing the
                      services offered by us. The terms 'you', 'your', 'user' refer to all registered
                      and unregistered users using services from Advanced GroHair &amp; GloSkin —
                      Namakkal.
                    </p>
                    <ul className="space-y-3">
                      {[
                        'User should be at least 17 years old or using the services under the supervision of a parent or guardian, who then will be the recipient of the Terms and Conditions.',
                        'The content of this application is for general purpose only and is subject to change without notice. All content provided by Advanced GroHair & GloSkin — Namakkal is strictly for information purpose only and must not be used as an alternate for emergency medical care.',
                      ].map((item, i) => (
                        <li key={i} className="flex gap-3">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {TERMS_SECTIONS.map((section) => (
                  <div
                    key={section.id}
                    className={`rounded-3xl border border-ink-100 bg-white p-8 shadow-soft transition-all ${activeSection === section.id ? 'ring-2 ring-brand-200' : ''}`}
                  >
                    <h3 className="mb-5 text-[18px] font-bold text-ink-900">{section.heading}</h3>
                    <ul className="space-y-3 text-[14.5px] leading-relaxed text-ink-600">
                      {section.items.map((item, i) => (
                        <li key={i} className="flex gap-3">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}

                <ContactCard />
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  )
}

function ContactCard() {
  return (
    <div className="mt-6 rounded-3xl border border-brand-100 bg-gradient-to-br from-rose-50 to-brand-50 p-8">
      <h3 className="text-[16px] font-bold text-ink-900">For further queries</h3>
      <p className="mt-1 text-[13.5px] text-ink-500">
        Reach out to our team for any questions about this policy.
      </p>
      <div className="mt-5 flex flex-wrap gap-5">
        <a
          href="https://adgrohairnamakkal.com"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 text-[13.5px] font-medium text-ink-700 hover:text-brand-600"
        >
          <Globe size={15} className="text-brand-500" />
          adgrohairnamakkal.com
        </a>
        <a
          href={`mailto:${clinicInfo.email}`}
          className="flex items-center gap-2 text-[13.5px] font-medium text-ink-700 hover:text-brand-600"
        >
          <Mail size={15} className="text-brand-500" />
          {clinicInfo.email}
        </a>
        <a
          href={`tel:${clinicInfo.phoneTel}`}
          className="flex items-center gap-2 text-[13.5px] font-medium text-ink-700 hover:text-brand-600"
        >
          <Phone size={15} className="text-brand-500" />
          {clinicInfo.phone}
        </a>
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full bg-ink-900 px-5 py-2.5 text-[13px] font-medium text-white transition-all hover:-translate-y-0.5 hover:bg-brand-500"
        >
          <ArrowLeft size={14} />
          Return Home
        </Link>
        <Link
          to="/Contact"
          className="inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-5 py-2.5 text-[13px] font-medium text-ink-900 transition-all hover:-translate-y-0.5 hover:border-brand-300"
        >
          Contact us
        </Link>
      </div>
    </div>
  )
}
