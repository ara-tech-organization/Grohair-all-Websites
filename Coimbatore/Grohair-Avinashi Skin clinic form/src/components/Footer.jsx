import logoImg from '../assets/Logo.png'

const quickLinks = [
  { name: 'Home', link: '#hero' },
  { name: 'Skin Problems', link: '#problems' },
  { name: 'Treatments', link: '#treatments' },
  { name: 'Patient Say', link: '#reviews' }
]
const services = [
  { name: 'Laser Resurfacing', link: '#laser' },
  { name: 'Microneedling', link: '#micro' },
  { name: 'Chemical Peels', link: '#peels' },
  { name: 'Hydrafacial', link: '#hydrafacial' }
]

const clinics = [
  {
    name: 'RS Puram, Coimbatore',
    address: '138/C, Thiruvenkatasamy Rd W, R.S. Puram, Coimbatore, Tamil Nadu 641002',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=138%2FC+Thiruvenkatasamy+Rd+W+RS+Puram+Coimbatore+Tamil+Nadu+641002',
    mapsEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3957.181723011597!2d76.9415925796347!3d11.009635661187103!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8590fe26ec521%3A0xe357a1585b4ebc31!2sAdvanced%20GroHair%20%26%20GloSkin%20R.S.%20Puram%2C%20Coimbatore!5e1!3m2!1sen!2sin!4v1788418488345!5m2!1sen!2sin',
  },
  {
    name: 'Avinashi Road, Coimbatore',
    address: '1056 C, Third Floor, UR House, Avinashi Rd, near Anna Silai, Coimbatore, Tamil Nadu 641018',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=1056+C+Third+Floor+UR+House+Avinashi+Rd+near+Anna+Silai+Coimbatore+Tamil+Nadu+641018',
    mapsEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3957.2147329735676!2d76.97136147963452!3d11.007178761195291!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba85936f2e0e4c3%3A0x4fdbcde758b4b087!2sAdvanced%20GroHair%20%26%20GloSkin%20-%20Avinashi%20Road%20%2F%20Coimbatore!5e1!3m2!1sen!2sin!4v1788418577176!5m2!1sen!2sin',
  },
]

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#0f1117]">

      {/* ── Logo + tagline ── */}
      <div className="px-5 py-5 border-b border-white/10 flex items-center justify-center gap-4">
        <div className="bg-white rounded-xl p-2">
          <img src={logoImg} alt="Advanced GroSkin & GloSkin" className="h-16 w-auto object-contain" />
        </div>
        <p className="text-[16px] text-white/35 leading-snug font-semibold text-center">Advanced GroSkin &amp; GloSkin<br />Coimbatore</p>
      </div>

      {/* ── Links ── */}
      <div className="flex px-5 py-6 border-b border-white/10 text-center">
        <div className="flex-1">
          <h4 className="text-[11px] font-extrabold text-white uppercase tracking-widest mb-4">Quick Links</h4>
          <ul className="flex flex-col gap-3">
            {quickLinks.map((l) => (
              <li key={l.name}><a href={l.link} className="text-[13px] text-white/50 hover:text-red-500 transition-colors">{l.name}</a></li>
            ))}
          </ul>
        </div>
        <div className="w-px bg-white/10 mx-2 self-stretch" />
        <div className="flex-1">
          <h4 className="text-[11px] font-extrabold text-white uppercase tracking-widest mb-4">Treatments</h4>
          <ul className="flex flex-wrap justify-center gap-2">
            {services.map((s) => (
              <li key={s.name}>
                <a
                  href={s.link}
                  className="inline-block text-[12px] text-white/55 hover:text-white bg-white/8 hover:bg-white/15 rounded-full px-3 py-1.5 transition-colors"
                >
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ── Our Clinics ── */}
      <div className="px-5 py-6 border-b border-white/10">
        <h4 className="text-[11px] font-extrabold text-white uppercase tracking-widest mb-4">Our Clinics</h4>
        <div className="grid grid-cols-2 gap-3">
          {clinics.map((clinic) => (
            <div key={clinic.name}>
              <h5 className="text-[14px] font-bold text-white mb-2">{clinic.name}</h5>

              <div className="relative rounded-[10px] overflow-hidden border border-white/15 bg-white/5 aspect-[16/10] mb-2">
                <iframe
                  src={clinic.mapsEmbedUrl}
                  title={`Advanced GroSkin & GloSkin — ${clinic.name}`}
                  className="absolute inset-0 w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <a
                href={clinic.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 active:text-red-500 group"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4 text-red-500 shrink-0 mt-0.5">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span className="text-[12px] text-white/45 leading-relaxed hover:text-red-400 active:text-red-400 transition-colors">
                  {clinic.address}
                </span>
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* ── Contact info ── */}
      <div className="px-5 py-5 border-b border-white/10 flex flex-col gap-4">

        {/* Phone → Dialer */}
        <a href="tel:+919047466900" className="flex items-center gap-3 group">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4 text-red-500 shrink-0">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.59 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.78a16 16 0 0 0 6 6l1.27-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
          </svg>
          <span className="text-[15px] text-white/45 hover:text-red-400 active:text-red-400 transition-colors">90474 66900</span>
        </a>

        {/* Email → Mail app */}
        <a href="mailto:advancedgrohaircoimbatore@gmail.com" className="flex items-center gap-3 group">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4 text-red-500 shrink-0">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
            <polyline points="22,6 12,13 2,6"/>
          </svg>
          <span className="text-[15px] text-white/45 hover:text-red-400 active:text-red-400 transition-colors">advancedgrohaircoimbatore@gmail.com</span>
        </a>

      </div>

      {/* ── Copyright ── */}
      <div className="px-5 py-4 text-center">
        <p className="text-[13px] text-white/20">© 2026 GroSkin &amp; GloSkin. All rights reserved.</p>
      </div>
    </footer>
  )
}
