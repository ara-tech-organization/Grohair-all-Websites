import React from 'react';
import './Results.css';
import results1 from '../assets/before-after-1.jpg';
import results2 from '../assets/before-after-2.jpg';
import results3 from '../assets/before-after-3.jpg';

const Results = () => {
  const resultCards = [
    {
      id: 1,
      image: results1,

    },
    {
      id: 2,
      image: results2,

    },
    {
      id: 3,
      image: results3,

    }
  ];

  return (
    <section className="results-gallery-section" id="results">
      <div className="container">
        <div className="results-header">
          <h2 className="section-heading">Real Laser Hair Reduction Results from Our Clients</h2>
        
        </div>

        <div className="results-grid">
          {resultCards.map((card) => (
            <div key={card.id} className="result-card">
              <div className="result-image-wrapper">
                <img src={card.image} alt={card.label ? `Before and After ${card.label}` : "Before and After"} className="result-image" />
              </div>
              {card.label && (
                <div className="result-label">
                  <h3>{card.label}</h3>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Results;
