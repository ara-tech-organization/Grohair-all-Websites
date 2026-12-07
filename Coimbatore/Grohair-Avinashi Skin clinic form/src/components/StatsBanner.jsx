const CalendarIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <rect x="3" y="4" width="18" height="17" rx="2" />
    <path d="M8 2v4M16 2v4M3 10h18" />
    <path d="m9 15 2 2 4-4" />
  </svg>
)

const ClinicIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <path d="M12 21c4-4.5 7-8.2 7-11.5A7 7 0 0 0 5 9.5C5 12.8 8 16.5 12 21Z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
)

const UsersIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" />
    <circle cx="10" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
)

const StarIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
)

const STATS = [
  { icon: CalendarIcon, value: '20+', label: 'Years of Excellence' },
  { icon: ClinicIcon, value: '200+', label: 'Clinics Nationwide' },
  { icon: UsersIcon, value: '20,000+', label: 'Patients Treated' },
  { icon: StarIcon, value: '4.8', label: 'Google Rating' },
]

export default function StatsBanner() {
  return (
    <section className="w-full bg-red-50/40 border-t border-b border-gray-100 py-6 px-4">
      <div className="grid grid-cols-2 gap-3">
        {STATS.map(({ icon: Icon, value, label }) => (
          <div
            key={label}
            className="flex flex-col items-center text-center gap-1.5 bg-white rounded-[14px] border border-gray-100 shadow-sm py-4 px-2"
          >
            <span className="w-11 h-11 rounded-full border border-red-100 bg-red-50 flex items-center justify-center text-red-700">
              <Icon />
            </span>
            <span className="text-[22px] leading-tight font-extrabold text-red-700">{value}</span>
            <span className="text-[11px] text-gray-500 leading-snug">{label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
