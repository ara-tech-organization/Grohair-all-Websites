import logoImg from '../assets/logo-header.webp'

const highlights = [
  { icon: '👥', text: '10+ Years Of Experience' },
  { icon: '🎓', text: 'Well-Certified Hair Care Experts' },
  { icon: '💳', text: 'Easy EMI Options' },
  { icon: '👨‍👩‍👧‍👦', text: '5000+ Happy Clients' },
  { icon: '✅', text: '100% Safest Non-Invasive Procedures' },
  { icon: '🔬', text: 'FDA-Approved Equipments' },
]

function Process() {
  return (
    <section className="clinic-section" id="process">
      <div className="section-container">
        <div className="clinic-wrapper">
          <div className="clinic-image">
            <img src={logoImg} alt="Advanced GroHair" />
          </div>
          <div className="clinic-content">
            <h2 className="clinic-title">Kovilambakkam's Best Hair Clinic</h2>
            <p className="clinic-desc">
              Advanced GroHair, the leading hair and skin clinic of Kovilambakkam, has
              gained people's trust over the years by simply incorporating advanced
              techniques to cure hair and skin-related issues. Our certified
              trichologists bring years of clinical expertise to deliver the best
              hair restoration results in the region.
            </p>
            <div className="clinic-highlights">
              {highlights.map((item, i) => (
                <div className="clinic-highlight-item" key={i}>
                  <span className="clinic-highlight-icon">{item.icon}</span>
                  <span className="clinic-highlight-text">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Process
