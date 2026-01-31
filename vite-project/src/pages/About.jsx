import React from "react";

const About = () => {
  return (
    <div className="container my-5">
      {/* About Intro */}
      <div className="row align-items-center">
        <div className="col-md-6 d-flex justify-content-center mb-4 mb-md-0">
          <div className="blob-shape">
            <img
              src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1170&auto=format&fit=crop"
              alt="Team"
              className="img-fluid"
            />
          </div>
        </div>

        <div className="col-md-6">
          <h2>About Us</h2>
          <h5 className="fw-bold">Who We Are</h5>

          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Dignissimos, at?
          </p>

          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime, at.
          </p>

          <button className="btn btn-outline-success">Read More &rarr;</button>
        </div>
      </div>

      {/* Training Section */}
      <section className="py-5">
        <h3 className="text-center fw-bold">
          Manage Projects with <span className="text-success">ProManage</span>
        </h3>

        <p className="text-center text-secondary mb-5">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Reiciendis,
          illo.
        </p>

        {/* Row 1 */}
        <div className="row g-4">
          <div className="col-md-6">
            <div className="p-4 rounded-4 shadow bg-dark text-white h-100">
              <div className="d-flex justify-content-between align-items-center">
                <h4 className="fw-bold mb-0">ProManage Essentials</h4>
                <span className="badge bg-success">Weekend</span>
              </div>

              <p className="mt-3 mb-1">10th December, Saturday</p>
              <p className="mb-1">10:00 AM – 12:00 PM</p>
              <p className="mb-4">Online</p>

              <button className="btn btn-success px-4 rounded-pill">
                Enroll Now &rarr;
              </button>
            </div>
          </div>

          <div className="col-md-6">
            <div className="p-4 rounded-4 shadow bg-white h-100">
              <div className="d-flex justify-content-between align-items-center">
                <h4 className="fw-bold mb-0">Advanced Project Planning</h4>
                <span className="badge bg-success">Weekend</span>
              </div>

              <p className="mt-3 mb-1">10th December, Saturday</p>
              <p className="mb-1">10:00 AM – 12:00 PM</p>
              <p className="mb-4">Online</p>

              <button className="btn btn-success px-4 rounded-pill">
                Enroll Now &rarr;
              </button>
            </div>
          </div>
        </div>

        {/* Row 2 */}
        <div className="row g-4 mt-1">
          <div className="col-md-6">
            <div className="p-4 rounded-4 shadow bg-white h-100">
              <div className="d-flex justify-content-between align-items-center">
                <h4 className="fw-bold mb-0">Team Collaboration Mastery</h4>
                <span className="badge bg-success">Weekend</span>
              </div>

              <p className="mt-3 mb-1">10th December, Saturday</p>
              <p className="mb-1">10:00 AM – 12:00 PM</p>
              <p className="mb-4">Online</p>

              <button className="btn btn-success px-4 rounded-pill">
                Enroll Now &rarr;
              </button>
            </div>
          </div>

          <div className="col-md-6">
            <div className="p-4 rounded-4 shadow bg-dark text-white h-100">
              <div className="d-flex justify-content-between align-items-center">
                <h4 className="fw-bold mb-0">Risk Management & Reporting</h4>
                <span className="badge bg-success">Weekend</span>
              </div>

              <p className="mt-3 mb-1">10th December, Saturday</p>
              <p className="mb-1">10:00 AM – 12:00 PM</p>
              <p className="mb-4">Online</p>

              <button className="btn btn-success px-4 rounded-pill">
                Enroll Now &rarr;
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
