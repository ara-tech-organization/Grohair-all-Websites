import { useState } from 'react';
import { ArrowRight, CalendarDays, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { FORM } from '../config.js';

// One id per page load, shared by every form instance, so the backend can de-duplicate.
const SUBMISSION_ID = crypto.randomUUID();
const PHONE_RE =/^(?:\+?91)?[6-9]\d{9}$/;

function encode(payload, format) {
  if (format === 'form') {
    const fd = new FormData();
    Object.entries(payload).forEach(([k, v]) => fd.append(k, v));
    return { body: fd, headers: {} };
  }
  if (format === 'urlencoded') {
    return {
      body: new URLSearchParams(payload).toString(),
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    };
  }
  return { body: JSON.stringify(payload), headers: { 'Content-Type': 'application/json' } };
}

/** variant="date": name, mobile, optional date. variant="concern": name, mobile, hair concern. */
export default function LeadForm({ variant = 'date', id, submitLabel, dark = false }) {
  const [values, setValues] = useState({ name: '', phone: '', city: '', date: '', concern: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [trap, setTrap] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const set = (k) => (e) => setValues((v) => ({ ...v, [k]: e.target.value }));

  const validate = () => {
    const e = {};
    if (values.name.trim().length < 2) e.name = 'Enter your full name.';
    if (!PHONE_RE.test(values.phone.replace(/[\s-]/g, ''))) e.phone = 'Enter a valid 10-digit mobile number.';
    if (values.city.trim().length < 2) e.city = 'Enter your city.';
    if (variant === 'concern' && !values.concern.trim()) e.concern = 'Tell us your hair concern.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev) => {
    ev.preventDefault();
    if (status === 'loading' || !validate()) return;
    setStatus('loading');
    try {
      if (!FORM.apiUrl) throw new Error('API endpoint not configured (src/config.js).');
      const clean = { ...values, name: values.name.trim(), city: values.city.trim(), phone: values.phone.replace(/[\s-]/g, '') };
      const erpPayload = {
        ...FORM.buildPayload(clean),
        submission_id: SUBMISSION_ID,
        form_id: window.location.pathname,
        _gotcha: trap,
      };
      const targets = [{ url: FORM.apiUrl, format: FORM.format, payload: erpPayload }];
      if (FORM.legacyApiUrl) {
        targets.push({ url: FORM.legacyApiUrl, format: FORM.legacyFormat || 'json', payload: FORM.buildLegacyPayload(clean) });
      }
      // Send to every endpoint; the lead counts as sent if at least one accepts it.
      const results = await Promise.allSettled(targets.map(async (t) => {
        const { body, headers } = encode(t.payload, t.format);
        const res = await fetch(t.url, { method: 'POST', headers, body });
        if (!res.ok) throw new Error(String(res.status));
      }));
      results.forEach((r, i) => { if (r.status === 'rejected') console.error('Lead endpoint failed:', targets[i].url, r.reason); });
      if (results.every((r) => r.status === 'rejected')) throw results[0].reason;
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: FORM.gtmEvent, form_location: id });
      if (FORM.thankYouPath) { window.location.assign(FORM.thankYouPath); return; }
      setStatus('success');
    } catch (err) {
      console.error(err);
      setErrorMsg(err.message === '429'
        ? 'Too many tries, please wait a few minutes and try again.'
        : "We couldn't send your details. Check your connection and try again, or call the clinic.");
      setStatus('error');
    }
  };

  const field = 'w-full rounded-xl border bg-white px-4 py-3 text-ink placeholder:text-ink/40 transition-colors focus:border-crimson focus:outline-none focus:ring-2 focus:ring-crimson/20';
  const label = `mb-1.5 block text-sm font-medium ${dark ? 'text-blush-100' : 'text-ink-soft'}`;
  const err = (k) => errors[k] && (
    <p id={`${id}-${k}-err`} className="mt-1 flex items-center gap-1 text-sm text-red-600" role="alert">
      <AlertCircle size={14} aria-hidden /> {errors[k]}
    </p>
  );

  if (status === 'success') {
    return (
      <div role="status" className="rounded-xl bg-blush-50 p-6 text-crimson-800">
        <CheckCircle2 className="mb-3" size={28} aria-hidden />
        <p className="font-display text-xl font-medium">Enquiry received</p>
        <p className="mt-1 text-ink-soft">Our team will contact you regarding your enquiry and appointment.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4" aria-describedby={`${id}-note`}>
      <div>
        <label htmlFor={`${id}-name`} className={label}>Full name</label>
        <input id={`${id}-name`} className={`${field} ${errors.name ? 'border-red-500' : 'border-ink/15'}`} autoComplete="name"
          value={values.name} onChange={set('name')} aria-invalid={!!errors.name} aria-describedby={errors.name ? `${id}-name-err` : undefined} />
        {err('name')}
      </div>
      <div>
        <label htmlFor={`${id}-phone`} className={label}>Mobile number</label>
        <input id={`${id}-phone`} type="tel" inputMode="numeric" autoComplete="tel" placeholder="10-digit mobile number"
          className={`${field} ${errors.phone ? 'border-red-500' : 'border-ink/15'}`}
          value={values.phone} onChange={set('phone')} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? `${id}-phone-err` : undefined} />
        {err('phone')}
      </div>
      <div>
        <label htmlFor={`${id}-city`} className={label}>City</label>
        <input id={`${id}-city`} autoComplete="address-level2" placeholder="Your city"
          className={`${field} ${errors.city ? 'border-red-500' : 'border-ink/15'}`}
          value={values.city} onChange={set('city')} aria-invalid={!!errors.city} aria-describedby={errors.city ? `${id}-city-err` : undefined} />
        {err('city')}
      </div>
      {variant === 'date' ? (
        <div>
          <label htmlFor={`${id}-date`} className={label}>
            <CalendarDays size={15} className="mr-1 inline -mt-0.5" aria-hidden />Preferred appointment date <span className="font-normal opacity-70">(optional)</span>
          </label>
          <input id={`${id}-date`} type="date" min={new Date().toISOString().split('T')[0]} className={`${field} border-ink/15`}
            value={values.date} onChange={set('date')} />
        </div>
      ) : (
        <div>
          <label htmlFor={`${id}-concern`} className={label}>Hair concern</label>
          <input id={`${id}-concern`} placeholder="For example: hair fall, thinning, bald patches"
            className={`${field} ${errors.concern ? 'border-red-500' : 'border-ink/15'}`}
            value={values.concern} onChange={set('concern')} aria-invalid={!!errors.concern} aria-describedby={errors.concern ? `${id}-concern-err` : undefined} />
          {err('concern')}
        </div>
      )}
      <input type="text" name="_gotcha" value={trap} onChange={(e) => setTrap(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true"
        style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />
      <button type="submit" disabled={status === 'loading'}
        className={`group flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 font-medium transition disabled:opacity-70 ${dark ? 'bg-white text-crimson-800 hover:bg-blush' : 'grad-crimson text-white shadow-glow hover:brightness-110'}`}>
        {status === 'loading' ? (<><Loader2 className="animate-spin" size={18} aria-hidden /> Sending…</>) : (<>{submitLabel}<ArrowRight size={18} className="transition-transform group-hover:translate-x-1" aria-hidden /></>)}
      </button>
      {status === 'error' && (
        <p role="alert" className="flex items-start gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-700">
          <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden />
          {errorMsg}
        </p>
      )}
      <p id={`${id}-note`} className={`text-sm ${dark ? 'text-blush-200' : 'text-ink-muted'}`}>Our team will contact you regarding your enquiry and appointment.</p>
    </form>
  );
}
