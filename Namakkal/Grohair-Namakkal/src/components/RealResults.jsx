import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, ChevronLeft, ChevronRight, Play } from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

import Reveal from './Reveal'
import ba1 from '../assets/ba1.webp'
import ba2 from '../assets/ba2.webp'
import ba3 from '../assets/ba3.webp'
import video1 from '../assets/video1.mp4'
import video2 from '../assets/video2.mp4'
import video3 from '../assets/video3.mp4'
import video4 from '../assets/video4.mp4'
import video5 from '../assets/video5.mp4'

const beforeAfter = [
  { id: 1, img: ba1 },
  { id: 2, img: ba2 },
  { id: 3, img: ba3 },
]

const videos = [
  { id: 1, src: video1 },
  { id: 2, src: video2 },
  { id: 3, src: video3 },
  { id: 4, src: video4 },
  { id: 5, src: video5 },
]

export default function RealResults() {
  const [playing, setPlaying] = useState(null)

  return (
    <section className="container-px py-20 lg:py-28">
      <div className="text-center">
        <span className="chip">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
          Real Results
        </span>
        <h2 className="heading-display mt-4 text-2xl sm:text-3xl lg:text-4xl">
          We innovate hair restoration solutions
        </h2>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-3">
        {beforeAfter.map((b, i) => (
          <Reveal key={b.id} delay={i * 0.08}>
            <div className="overflow-hidden rounded-2xl border border-ink-100 shadow-soft">
              <img
                src={b.img}
                alt={`Hair restoration result ${b.id}`}
                loading="lazy"
                className="w-full object-contain"
              />
            </div>
          </Reveal>
        ))}
      </div>

      <div className="results-swiper relative mt-10">
        <Swiper
          modules={[Navigation, Pagination]}
          navigation={{ nextEl: '.results-next', prevEl: '.results-prev' }}
          pagination={{
            el: '.results-dots',
            clickable: true,
            bulletClass: 'results-bullet',
            bulletActiveClass: 'results-bullet-active',
          }}
          loop
          slidesPerView={2}
          spaceBetween={16}
          breakpoints={{ 640: { slidesPerView: 4, spaceBetween: 16 } }}
          onSlideChange={() => setPlaying(null)}
        >
          {videos.map((v) => (
            <SwiperSlide key={v.id}>
              <div className="relative aspect-[9/16] overflow-hidden rounded-2xl bg-ink-900 shadow-card">
                {playing === v.id ? (
                  <video
                    src={v.src}
                    autoPlay
                    controls
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                ) : (
                  <button
                    type="button"
                    aria-label={`Play client result video ${v.id}`}
                    onClick={() => setPlaying(v.id)}
                    className="group absolute inset-0 cursor-pointer"
                  >
                    <video
                      src={v.src}
                      muted
                      preload="metadata"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <span className="absolute inset-0 bg-black/40 transition-colors duration-300 group-hover:bg-black/50" />
                    <span className="absolute inset-0 grid place-items-center">
                      <span className="grid h-14 w-14 place-items-center rounded-full bg-brand-500 text-white shadow-glow ring-4 ring-white/20 transition-transform duration-300 group-hover:scale-110">
                        <Play size={22} className="translate-x-0.5 fill-current" />
                      </span>
                    </span>
                  </button>
                )}
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <button
          type="button"
          aria-label="Previous"
          className="results-prev absolute -left-3 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white text-ink-900 shadow-card ring-1 ring-ink-100 transition-all duration-200 hover:bg-brand-500 hover:text-white hover:ring-transparent active:scale-90 sm:-left-5"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          type="button"
          aria-label="Next"
          className="results-next absolute -right-3 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white text-ink-900 shadow-card ring-1 ring-ink-100 transition-all duration-200 hover:bg-brand-500 hover:text-white hover:ring-transparent active:scale-90 sm:-right-5"
        >
          <ChevronRight size={20} />
        </button>

        <div className="results-dots mt-5 flex justify-center gap-2" />
      </div>

      <div className="mt-10 flex justify-center">
        <Link to="/appointment" className="btn-primary">
          Book Your Consultation Now
          <ArrowUpRight size={16} />
        </Link>
      </div>
    </section>
  )
}
