import React from 'react';
import styles from './YouTubeTestimonial.module.css';
import { FaUserMd, FaMicroscope, FaMapMarkerAlt, FaStar } from 'react-icons/fa';

import hero1 from '../../assets/Skin Treatments/Microblading.jpg';
import hero2 from '../../assets/Skin Treatments/Botox.jpg';
import hero3 from '../../assets/Hair Treatments/mesotheraphy1.jpg';
import hero4 from '../../assets/Skin Treatments/Skin brightening.jpg';

const FEATURES = [
  {
    icon: <FaUserMd />,
    title: 'Expert Dermatologists',
    text: 'Board-certified hair & skin specialists guiding every treatment plan at our Sahakar Nagar clinic.',
  },
  {
    icon: <FaMicroscope />,
    title: 'Advanced Technology',
    text: 'Latest FDA-approved devices for hair restoration, laser therapy, and skin rejuvenation.',
  },
  {
    icon: <FaMapMarkerAlt />,
    title: 'Heart of Sahakar Nagar',
    text: 'Conveniently located on Sahakarnagar Main Rd, Bengaluru — easy access and ample parking.',
  },
  {
    icon: <FaStar />,
    title: 'Proven Results',
    text: 'Hundreds of happy clients across Bengaluru trust us for visible, long-lasting transformations.',
  },
];

export default function WhyChooseSahakarNagar() {
  return (
    <section className={styles.wrapper} aria-label="Why choose Sahakar Nagar">
      <h1 className={styles.testimonialheading}>Why Choose Our Sahakar Nagar Clinic</h1>
      <div className={styles.inner}>

        {/* LEFT — CLEAN 4-PHOTO COLLAGE */}
        <aside className={styles.left}>
          <div className={styles.grid4}>
            <img src={hero1} alt="Skin treatment" />
            <img src={hero2} alt="Aesthetic care" />
            <img src={hero3} alt="Hair treatment" />
            <img src={hero4} alt="Skin brightening" />
          </div>

          <div className={styles.leftOverlay}>
            <div className={styles.brand}>GroHair & GloSkin</div>
            <h2 className={styles.head}>Book your Appointments Now</h2>
          </div>
        </aside>

        {/* RIGHT — FEATURE HIGHLIGHTS */}
        <main className={styles.right}>
          <div className={styles.featureGrid}>
            {FEATURES.map((f) => (
              <article key={f.title} className={styles.featureCard}>
                <div className={styles.featureIcon}>{f.icon}</div>
                <h4 className={styles.featureTitle}>{f.title}</h4>
                <p className={styles.featureText}>{f.text}</p>
              </article>
            ))}
          </div>
        </main>
      </div>
    </section>
  );
}
