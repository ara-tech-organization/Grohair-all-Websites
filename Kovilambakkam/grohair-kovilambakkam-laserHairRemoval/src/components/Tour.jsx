import React from 'react';
import './Tour.css';

import tour1 from '../assets/tour-1.jpeg';
import tour2 from '../assets/tour-2.jpeg';
import tour3 from '../assets/tour-3.jpeg';
import tour4 from '../assets/tour-4.jpeg';
import tour5 from '../assets/tour-5.jpeg';
import tour6 from '../assets/tour-6.jpeg';
import tour7 from '../assets/tour-7.jpeg';
import tour8 from '../assets/tour-8.jpeg';
import tour9 from '../assets/tour-9.jpeg';

const Tour = () => {
  const images = [
    tour1, tour2, tour3,
    tour4, tour5, tour6,
    tour7, tour8, tour9
  ];

  return (
    <section className="tour-section" id="tour">
      <div className="container">
        <div className="section-header">
          <h2 className="primary-heading">Take a Tour of Our Luxurious Clinic</h2>
          <p className="section-subtext">
            Experience the comfort and state-of-the-art facilities designed for your premium skin care journey.
          </p>
        </div>

        <div className="tour-gallery">
          {images.map((img, index) => (
            <div key={index} className="tour-image-card">
              <img src={img} alt={`Clinic Tour ${index + 1}`} className="tour-image" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tour;
