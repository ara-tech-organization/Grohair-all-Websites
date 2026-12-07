import React from 'react';
import './Results.css';
import resultsMain from '../assets/before-after-full.png';

const Results = () => {
  return (
    <section className="results-gallery-section" id="results">
      <div className="container">
        <div className="results-header">
          <h2 className="section-heading">Real Scalp Micro Pigmentation Results from Our Clients</h2>
         
        </div>

        <div className="results-single-container">
          <div className="result-card-single">
            <div className="result-image-wrapper-single">
              <img src={resultsMain} alt="Before and After Results" className="result-image-single" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Results;
