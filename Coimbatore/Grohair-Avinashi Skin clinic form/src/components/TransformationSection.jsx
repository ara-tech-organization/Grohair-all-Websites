import { useScrollReveal } from '../hooks/useScrollReveal'

const reviews = [
  {
    name: 'Raja Sree',
    time: '6 days ago',
    avatar: 'RS',
    text: "I visited this clinic for skin consultation and I'm very happy with the service. The consultation was very thorough, and the doctor Elakiya patiently answered all my questions. They suggested a customized treatment plan. The staff is supportive and the follow-ups are well organized.",
  },
  {
    name: 'Inba Sekar',
    time: '2 weeks ago',
    avatar: 'IS',
    text: "I recently visited this clinic and I'm really satisfied with their consultation and the Doctor clearly explained the problem.",
  },
  {
    name: 'Arjun Brintha',
    time: '5 weeks ago',
    avatar: 'AB',
    text: 'I had a very good consultation experience. The consultant explained my problem clearly and suggested the right treatment. The staff were friendly and the clinic was clean and professional. I feel confident and satisfied after my visit.',
  },
  {
    name: 'Jeeva K',
    time: '16 weeks ago',
    avatar: 'JK',
    text: "I recently completed three skin rejuvenation sessions at Advanced GroSkin & GloSkin, and the overall experience has been highly satisfying. The clinic maintains excellent hygiene standards, and the staff is well-trained, courteous, and professional. Each session was conducted efficiently, with the medical team explaining the procedure clearly and ensuring comfort throughout. I'm excited to continue my sessions and see visible changes in my skin! ❤️👍",
  },
  {
    name: 'Raja D',
    time: '8 weeks ago',
    avatar: 'RD',
    badge: 'Local Guide',
    text: 'I recently completed CHS system at Advanced GroSkin & GloSkin, and the overall experience has been highly satisfying. The clinic maintains excellent hygiene standards, and the staff is well-trained, courteous, and professional. Specially skin expert Mansoor brother treating me well and doing great work ❤️',
  },
]

// Duplicated once so the marquee loop is seamless
const track = [...reviews, ...reviews]

const Stars = () => (
  <div className="flex gap-0.5">
    {Array(5).fill(0).map((_, i) => (
      <svg key={i} viewBox="0 0 20 20" fill="#FBBF24" className="w-3.5 h-3.5">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
)

const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 shrink-0">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
)

export default function TransformationSection() {
  const headRef = useScrollReveal()

  return (
    <section id="reviews" className="py-10 bg-white scroll-mt-20">
      {/* Heading */}
      <div ref={headRef} className="reveal px-4 mb-6 text-center">
        <h2 className="text-[22px] font-bold text-gray-900 mb-1">
          What Our <span className="text-red-700">Clients Say</span>
        </h2>
        <p className="text-[13px] text-gray-400">Real experiences from real people</p>
      </div>

      {/* ── Auto-scrolling review marquee ── */}
      <div className="overflow-hidden -mx-4">
        <div className="reviews-track flex gap-4 w-max px-4">
          {track.map((r, i) => (
            <div
              key={i}
              className="shrink-0 w-[260px] bg-white border border-gray-200 rounded-[14px] p-[18px] shadow-[0_2px_10px_rgba(0,0,0,0.05)]"
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-2.5">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-[13px] shrink-0 bg-red-700">
                  {r.avatar}
                </div>
                <div>
                  <p className="text-[14px] font-bold text-gray-900 leading-tight">{r.name}</p>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    {r.badge && (
                      <span className="text-[9px] font-semibold bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded-full">
                        {r.badge}
                      </span>
                    )}
                    <span className="text-[11px] text-gray-400">{r.time}</span>
                  </div>
                </div>
              </div>

              <Stars />

              <p className="text-[13px] text-gray-600 leading-relaxed line-clamp-5 mt-2.5 mb-3">
                {r.text}
              </p>

              <div className="flex items-center gap-1.5 pt-2.5 border-t border-gray-200 text-[11px] text-gray-400">
                <GoogleIcon />
                Google Review
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
