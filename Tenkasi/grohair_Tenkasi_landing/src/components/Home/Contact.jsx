import "./Contact.css";

export default function Contact() {
  return (
    <div className="container-fluid py-5" data-aos="fade-up" id="contact">
      <div className="container py-5">
        <div className="row mx-0 justify-content-center text-center">
          <div className="col-lg-6">
            <h6 className="d-inline-block bg-light text-primary text-uppercase py-1 px-2 gro-radius">Contact</h6>
            <h2 className="mb-5">Get In Touch</h2>
          </div>
        </div>
        <div className="row justify-content-center text-center">
          <div className="col-lg-4 mb-4">
            <i className="fa fa-map-marker-alt text-primary mb-3" style={{ fontSize: "1.5rem" }}></i>
            <p>
              1B Si, No.5/1A, Madurai - Tenkasi Main Rd,
              <br />
              near by Ishana Honda, Sakthi Nagar,
              <br />
              Tenkasi, Tamil Nadu 627811
            </p>
          </div>
          <div className="col-lg-4 mb-4">
            <i className="fa fa-phone-alt text-primary mb-3" style={{ fontSize: "1.5rem" }}></i>
            <p>
              <a href="tel:+918110956789" className="text-dark">(+91) 81109 56789</a>
            </p>
          </div>
          <div className="col-lg-4 mb-4">
            <i className="fa fa-envelope text-primary mb-3" style={{ fontSize: "1.5rem" }}></i>
            <p>
              <a href="mailto:tenkasi@adgrohair.com" className="text-dark">tenkasi@adgrohair.com</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
