import { useEffect } from 'react';
import { ArrowLeft, CheckCircle2, Phone } from 'lucide-react';
import { CLINIC } from '../config.js';
import logoUrl from '../assets/logo.png';

const HOME = import.meta.env.BASE_URL;

export default function ThankYou() {
  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: 'thank_you_page_view' });
  }, []);

  return (
    <main className="grid min-h-screen place-items-center bg-ink px-5 py-16 text-white">
      <div className="w-full max-w-lg rounded-[2rem] bg-cream p-8 text-center text-ink shadow-soft sm:p-12">
        <img src={logoUrl} alt={CLINIC.name} className="mx-auto h-14 w-auto" />
        <CheckCircle2 className="mx-auto mt-8 text-crimson-700" size={48} aria-hidden />
        <h1 className="mt-4 text-3xl font-medium">Thank you!</h1>
        <p className="mt-3 text-ink-body">Your enquiry has been received. Our team will contact you shortly regarding your enquiry and appointment.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          {CLINIC.phone && (
            <a href={`tel:${CLINIC.phone}`} className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-crimson-700 px-4 py-3 font-medium text-crimson-700 transition hover:bg-crimson-700 hover:text-white sm:flex-1">
              <Phone size={18} aria-hidden />Call {CLINIC.phoneDisplay}
            </a>
          )}
          <a href={HOME} className="grad-crimson inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 py-3 font-medium text-white shadow-glow transition hover:brightness-110 sm:flex-1">
            <ArrowLeft size={18} aria-hidden />Back to home
          </a>
        </div>
      </div>
    </main>
  );
}
