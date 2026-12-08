import { useScrollReveal } from '../hooks/useScrollReveal'

import laserImg from '../assets/laser.jpg'
import peelImg  from '../assets/chemical-peels.jpg'
import hydraImg from '../assets/Hydrafacial.png'
import qswitchImg from '../assets/Qswitch.jpeg'
import rfImg from '../assets/RF-Facial.png'

const treatments = [
  {
    emoji: '🟡',
    title: 'Skin Peels',
    lines: [
      'Best for: Skin Brightening & Pigmentation',
      'Deep exfoliation that clears dead skin and reduces acne marks, tan and dullness. It is suitable for most skin types, with minimal discomfort.',
    ],
    img: peelImg,
    accent: '#eab308',
    tag: 'Brightening',
  },
  {
    emoji: '🔴',
    title: 'Q-Switched Laser',
    lines: [
      'Best for: Skin Brightening & Pigmentation',
      'Focused laser pulses break down stubborn pigment such as melasma, dark spots and sun damage, with the settings adjusted to your skin tone.',
    ],
    img: qswitchImg,
    accent: '#ef4444',
    tag: 'Pigmentation',
  },
  {
    emoji: '🟠',
    title: 'Diode Laser',
    lines: [
      'Best for: Permanent Hair Reduction',
      'Fast, comfortable, long-lasting hair reduction for small and large areas. Most people need a course of sessions for the best results.',
    ],
    img: laserImg,
    accent: '#f97316',
    tag: 'Hair Reduction',
  },
  {
    emoji: '🟣',
    title: 'RF Facials',
    lines: [
      'Best for: Ageless Skin',
      'Radiofrequency energy tightens skin and boosts collagen. It softens fine lines and brings back a lifted glow, with no downtime.',
    ],
    img: rfImg,
    accent: '#a855f7',
    tag: 'Ageless',
  },
  {
    emoji: '🟢',
    title: 'Hydrafacial',
    lines: [
      'Best for: Dry & Dull Skin',
      'Cleanses, exfoliates, extracts and hydrates in one session. You get an instant glow with zero downtime, and it is safe for all skin types.',
    ],
    img: hydraImg,
    imgPosition: 'center 24%',
    accent: '#22c55e',
    tag: 'Instant Glow',
  },
]

export default function TreatmentsSection() {
  const listRef = useScrollReveal()

  return (
    <section id="treatments" className="px-4 py-7 bg-gray-50 scroll-mt-20">
      {/* Heading */}
      <h2 className="text-[20px] font-extrabold text-gray-900 text-center mb-1">
        Our <span className="text-red-700">Skin Treatments</span> in Kovilpatti
      </h2>
      <p className="text-[12px] text-gray-400 text-center mb-4">
        Advanced skin care by experienced doctors, planned around your skin.
      </p>

      <div ref={listRef} className="reveal-stagger flex flex-col gap-4">
        {treatments.map((t) => {
          const sectionId = t.title.toLowerCase().replace(/[^a-z]+/g, '-');
          return (
            <div key={t.title} id={sectionId} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 scroll-mt-24">
              {/* Image area */}
              {t.img ? (
                <img src={t.img} alt={t.title} className="w-full h-[290px] object-cover" style={{ objectPosition: t.imgPosition || 'center' }} />
              ) : (
                <div
                  className="w-full h-[150px] flex items-center justify-center text-[48px]"
                  style={{ background: `${t.accent}12` }}
                >
                  {t.emoji}
                </div>
              )}

              {/* Body */}
              <div className="px-4 pt-3 pb-4">
                {/* Tag + title row */}
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className="text-[10px] font-bold px-2 py-0.5 rounded-full text-white"
                    style={{ background: t.accent }}
                  >
                    {t.tag}
                  </span>
                </div>
                <h3 className="text-[15px] font-bold text-gray-900 mb-2">
                  {t.emoji} {t.title}
                </h3>
                {t.lines.map((line, i) => (
                  <p key={i} className="text-[12px] text-gray-500 mb-2 leading-relaxed">{line}</p>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  )
}
