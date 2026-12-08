import { useEffect } from 'react';
import { CheckCircle2, Phone } from 'lucide-react';
import { CLINIC } from '../config.js';
import logoUrl from '../assets/logo.png';

/** Shown at /thankyou after a successful enquiry. GTM (in index.html) fires on this page load. */
export default function ThankYou() {
  useEffect(() => {
    document.title = `Thank you | ${CLINIC.name}`;
    const meta = document.createElement('meta');
    meta.name = 'robots'; meta.content = 'noindex';
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);

  // BASE_URL is /skin-clinic/ for Hostinger and ./ for the local root build.
  const home = import.meta.env.BASE_URL;

  return (
    <main className="grid min-h-screen place-items-center bg-ink px-5 py-10 text-white">
      <div className="w-full max-w-md rounded-[2rem] bg-cream p-8 text-center text-ink shadow-soft">
        <img src={logoUrl} alt={CLINIC.name} className="mx-auto h-16 w-auto" />
        <span className="mx-auto mt-6 grid h-16 w-16 place-items-center rounded-full bg-blush-100 text-crimson-700"><CheckCircle2 size={34} aria-hidden /></span>
        <h1 className="mt-5 text-3xl font-medium">Thank you!</h1>
        <p className="mt-3 text-ink-body">Your enquiry has been received. Our team will contact you shortly regarding your consultation.</p>
        {CLINIC.phone && (
          <a href={`tel:${CLINIC.phone}`} className="mt-6 inline-flex items-center justify-center gap-2 font-medium text-crimson-700 hover:underline"><Phone size={18} aria-hidden />{CLINIC.phoneDisplay}</a>
        )}
        <a href={home} className="grad-crimson mt-6 flex items-center justify-center rounded-full px-6 py-3 font-medium text-white shadow-glow transition hover:brightness-110">Back to home</a>
      </div>
    </main>
  );
}
