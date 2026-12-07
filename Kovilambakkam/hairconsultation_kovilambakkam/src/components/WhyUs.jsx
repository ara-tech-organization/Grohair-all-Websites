function WhyUs() {
  return (
    <section className="why-us" id="why-us">
      <div className="section-container">
        <div className="why-wrapper">
          <div className="why-content">
            <h2 className="why-title">India's Advanced Hair Solutions</h2>
            <p className="why-tagline">
              "No Matter How You Lost It, We Help You Regrow It Better."
            </p>
            <p className="why-text">
              At Advanced GroHair, we specialize in scientifically proven hair
              restoration treatments designed to tackle every stage of hair loss
              and scalp concern. Backed by advanced technology and years of
              clinical expertise, our solutions are tailored to deliver visible
              and long-lasting results.
            </p>
            <p className="why-text">
              Our expert trichologists carefully analyze your hair and scalp
              condition to recommend personalized treatments that stimulate
              natural hair growth, strengthen follicles, and restore confidence.
            </p>
            <p className="why-text">
              From early hair thinning to advanced hair loss, we provide complete
              care through cutting-edge procedures and customized treatment plans.
            </p>
            <div className="why-checks">
              <div className="why-check-item">
                <span className="why-check-icon">✔</span>
                <span>Personalized Hair Analysis</span>
              </div>
              <div className="why-check-item">
                <span className="why-check-icon">✔</span>
                <span>Advanced Growth Therapies</span>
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
              Start your hair regrowth journey with confidence.
            </p>
            <a href="#consultation" className="why-cta-btn">
              Book Your Consultation Today
            </a>
          </div>

          <div className="why-video">
            <div className="why-video-embed">
              <iframe
                src="https://www.youtube.com/embed/_S_Dm3C5vHs?autoplay=1&mute=1&controls=0&loop=1&playlist=_S_Dm3C5vHs"
                title="GroHair Video"
                style={{ border: 0 }}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyUs
