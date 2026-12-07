import { useState } from 'react'
import testimonialVideo from '../assets/videos/testimonial.mp4'
import doctorVideo from '../assets/videos/doctor_video.mp4'

const videos = [
  { src: testimonialVideo, title: 'Client Testimonial' },
  { src: doctorVideo, title: 'Doctor Overview' },
]

function WhyUs() {
  const [currentVideo, setCurrentVideo] = useState(0)

  return (
    <section className="why-us" id="why-us">
      <div className="section-container">
        <div className="why-wrapper">
          <div className="why-content">
            <h2 className="why-title">India's Advanced Hair & Skin Solutions</h2>
            <p className="why-tagline">
              "No Matter the Concern, We Help You Look and Feel Your Best."
            </p>
            <p className="why-text">
              At Advanced GroHair and GloSkin, we specialize in scientifically proven hair
              restoration and skin rejuvenation treatments designed to tackle
              every concern — from hair loss and scalp issues to pigmentation,
              acne, and aging skin. Backed by advanced technology and years of
              clinical expertise, our solutions deliver visible and long-lasting
              results.
            </p>
            <p className="why-text">
              Our expert trichologists and dermatologists carefully analyze your
              hair, scalp, and skin condition to recommend personalized
              treatments that stimulate natural hair growth, strengthen
              follicles, and restore radiant, healthy skin.
            </p>
            <p className="why-text">
              From early hair thinning to advanced hair loss, and from acne scars
              to skin brightening, we provide complete care through cutting-edge
              procedures and customized treatment plans.
            </p>
            <div className="why-checks">
              <div className="why-check-item">
                <span className="why-check-icon">✔</span>
                <span>Personalized Hair & Skin Analysis</span>
              </div>
              <div className="why-check-item">
                <span className="why-check-icon">✔</span>
                <span>Advanced Growth & Rejuvenation Therapies</span>
              </div>
              <div className="why-check-item">
                <span className="why-check-icon">✔</span>
                <span>Proven Clinical Results</span>
              </div>
              <div className="why-check-item">
                <span className="why-check-icon">✔</span>
                <span>Safe & Effective Treatments</span>
              </div>
            </div>
            <p className="why-cta-text">
              Start your hair and skin transformation journey with confidence.
            </p>
            <a href="#consultation" className="why-cta-btn">
              Book Your Consultation Today
            </a>
          </div>

          <div className="why-video">
            <button
              className="why-video-arrow why-video-arrow-left"
              onClick={() => setCurrentVideo((prev) => (prev - 1 + videos.length) % videos.length)}
              aria-label="Previous video"
            >
              ‹
            </button>
            <div className="why-video-embed">
              <video
                key={videos[currentVideo].src}
                autoPlay
                muted
                controls
                loop
                playsInline
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'contain' }}
              >
                <source src={videos[currentVideo].src} type="video/mp4" />
              </video>
            </div>
            <button
              className="why-video-arrow why-video-arrow-right"
              onClick={() => setCurrentVideo((prev) => (prev + 1) % videos.length)}
              aria-label="Next video"
            >
              ›
            </button>
            <div className="why-video-controls">
              <button
                className={`why-video-dot${currentVideo === 0 ? ' active' : ''}`}
                onClick={() => setCurrentVideo(0)}
                aria-label="Testimonial video"
              />
              <button
                className={`why-video-dot${currentVideo === 1 ? ' active' : ''}`}
                onClick={() => setCurrentVideo(1)}
                aria-label="Doctor video"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyUs
