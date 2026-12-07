import React from 'react';
import './Testimonials.css';

const Testimonials = () => {
  const reviews = [
    {
      id: 1,
      name: "Jagadheesh Waran",
      reviewCount: 4,
      photoCount: 0,
      rating: 5,
      time: "2 weeks ago",
      isNew: true,
      text: "I visited Gro hair clinic in Kovilambakkam for my hair loss problem. I was searching for best clinic for hair transplant and within my budget, I was suggested with transplant and maintenance sessions under doctor guidance. Now my treatment is completed and also my maintenance, good results. I suggest you guys this branch for a well equipped and safe transplant procedures by surgeons. Get your treatments safely.",
      initial: "J"
    },
    {
      id: 2,
      name: "mani thala",
      reviewCount: 2,
      photoCount: 0,
      rating: 5,
      time: "4 weeks ago",
      isNew: true,
      text: "I came to this clinic by my friend reference, he already done gfc and prp treatment here and good results are noticed. I enrolled for gfc treatment and completed my sessions and visible results are noticed in my hair growth. Thanks to Grow hair clinic. Staffs and ambience is cool. Equipments used for our treatments are hygienically maintained. As i feared for injections it is not much painful but given me very good results. Thanks to doctors and staffs. Highly recommendable place,price is also affordable for treatments",
      initial: "M"
    }
  ];

  return (
    <section className="testimonials-section" id="testimonials">
      <div className="container">
        <div className="section-header">
          <h2 className="primary-heading">What Our Clients Say</h2>
          <p className="section-subtext">Real stories from real people who transformed their confidence with us.</p>
        </div>

        <div className="testimonials-grid">
          {reviews.map((review) => (
            <div key={review.id} className="testimonial-card">
              <div className="card-top">
                <div className="user-info">
                  <div className="user-avatar">{review.initial}</div>
                  <div className="user-meta">
                    <h4 className="user-name">{review.name}</h4>
                    <p className="user-stats">{review.reviewCount} reviews • {review.photoCount} photos</p>
                  </div>
                </div>
                <div className="google-icon">G</div>
              </div>
              
              <div className="rating-info">
                <div className="stars">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className={`star ${i < review.rating ? 'filled' : ''}`}>★</span>
                  ))}
                </div>
                <span className="review-time">{review.time}</span>
                {review.isNew && <span className="new-badge">NEW</span>}
              </div>

              <div className="testimonial-text">
                <p>"{review.text}"</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
