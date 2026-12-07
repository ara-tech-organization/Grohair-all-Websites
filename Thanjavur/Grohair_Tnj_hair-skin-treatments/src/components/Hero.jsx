import beforeImg from '../assets/beforeafter/1.png'
import afterImg from '../assets/beforeafter/2.png'

function Hero() {
  return (
    <section className="hero">
      <div className="hero-layout">
        {/* LEFT - Heading & Tags */}
        <div className="hero-left">
          <h1>
            <span className="highlight">Flaunt</span> Your Hair and skin
            Like Never Before
          </h1>
          <div className="hero-tags">
            <span>Stunning Results</span>
            <span className="tag-divider">|</span>
            <span>Successful Treatments</span>
            <span className="tag-divider">|</span>
            <span>Painless Procedures</span>
          </div>
        </div>

        {/* CENTER - Offer Cards, Trust & CTA */}
        <div className="hero-center">
          <div className="hero-offer-card">
            <div className="hero-offer-row">
              <p>Book <strong className="offer-highlight-red">HAIR</strong> Treatment, Get <strong className="offer-highlight-yellow">SKIN</strong> Treatment</p>
              <span className="offer-free-badge"><span className="offer-free-text">FREE!</span></span>
            </div>
            <div className="hero-offer-divider"></div>
            <div className="hero-offer-row">
              <p>Book <strong className="offer-highlight-yellow">SKIN</strong> Treatment, Get <strong className="offer-highlight-red">HAIR</strong> Treatment</p>
              <span className="offer-free-badge"><span className="offer-free-text">FREE!</span></span>
            </div>
          </div>

          <div className="hero-trust">
            <div className="hero-google-rating">
              <span className="google-g">G</span>
              <div className="rating-info">
                <span className="rating-label">Google Rating <strong>4.8/5</strong></span>
                <div className="rating-stars">★★★★<span className="star-half">★</span></div>
              </div>
            </div>
            <div className="hero-guarantee">
              <svg className="guarantee-seal" viewBox="0 0 200 200" width="140" height="140">
                <defs>
                  <path id="curveTop" d="M 35,100 A 65,65 0 0,1 165,100" fill="none" />
                  <path id="curveBottom" d="M 165,105 A 65,65 0 0,1 35,105" fill="none" />
                </defs>
                <circle cx="100" cy="100" r="94" fill="none" stroke="#d41920" strokeWidth="4" />
                <circle cx="100" cy="100" r="78" fill="none" stroke="#d41920" strokeWidth="2" />
                <text fill="#d41920" fontFamily="Poppins, sans-serif" fontSize="13" fontWeight="700" letterSpacing="3">
                  <textPath href="#curveTop" startOffset="50%" textAnchor="middle">QUICK RESULTS</textPath>
                </text>
                <text fill="#d41920" fontFamily="Poppins, sans-serif" fontSize="12" fontWeight="700" letterSpacing="2.5">
                  <textPath href="#curveBottom" startOffset="50%" textAnchor="middle">VISIBLE RESULTS</textPath>
                </text>
                <text x="100" y="88" textAnchor="middle" fill="#d41920" fontSize="12" letterSpacing="4">&#9733;&#9733;&#9733;</text>
                <line x1="30" y1="93" x2="78" y2="93" stroke="#d41920" strokeWidth="2" />
                <line x1="122" y1="93" x2="170" y2="93" stroke="#d41920" strokeWidth="2" />
                <text x="100" y="112" textAnchor="middle" fill="#d41920" fontFamily="Poppins, sans-serif" fontSize="22" fontWeight="800" letterSpacing="2">GUARANTEE</text>
                <line x1="30" y1="118" x2="78" y2="118" stroke="#d41920" strokeWidth="2" />
                <line x1="122" y1="118" x2="170" y2="118" stroke="#d41920" strokeWidth="2" />
                <text x="100" y="134" textAnchor="middle" fill="#d41920" fontSize="12" letterSpacing="4">&#9733;&#9733;&#9733;</text>
              </svg>
            </div>
          </div>

          <a href="tel:+918098756789" className="hero-call-btn">Click Here to Call</a>
        </div>

        {/* RIGHT - Before/After */}
        <div className="hero-before-after">
          <div className="ba-image ba-before">
            <img src={beforeImg} alt="Before and After treatment" />
            <span className="ba-hero-label ba-hero-before">Before</span>
            <span className="ba-hero-label ba-hero-after">After</span>
          </div>
          <div className="ba-image ba-after">
            <img src={afterImg} alt="Before and After treatment" />
            <span className="ba-hero-label ba-hero-before">Before</span>
            <span className="ba-hero-label ba-hero-after">After</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
