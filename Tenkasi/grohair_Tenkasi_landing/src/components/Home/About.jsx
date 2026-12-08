import "./About.css";

export default function About() {
  return (
    <div className="container-fluid py-5" data-aos="fade-up" id="about">
      <div className="container py-5">
        <div className="row mx-0 justify-content-center text-center">
          <div className="col-lg-6">
            <h6 className="d-inline-block bg-light text-primary text-uppercase py-1 px-2 gro-radius">About Us</h6>
            <h2 className="mb-5">About GroHair &amp; GloSkin</h2>
          </div>
        </div>
        <div className="row">
          <div className="col-12 text-center">
            {/* TODO: About content to be provided */}
            <p>Content coming soon.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
