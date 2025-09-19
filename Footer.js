import React from "react";

const Footer = () => {
  return (
    <footer className="bg-dark text-white pt-5 pb-3">
      <div className="container">
        <div className="row">
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold">eIndustries</h5>
            <p style={{ fontSize: "14px" }}>
              Founded in the year 2004, "Prism Calibration center", have earned
              tremendous fame in offering Calibration, Validation, Environment
              Audit, Instant Supply and Work Optimization. We have also gained
              appreciation in trading Measuring Instruments, Work Optimization
              Tools and Infrared Guns.
            </p>
            <p className="text-warning fw-bold">
              NABL & GPCB Approved Calibration and Environmental Testing Lab
            </p>
          </div>

          <div className="col-md-4 mb-4">
            <h5 className="fw-bold">Quick Links</h5>
            <ul className="list-unstyled" style={{ fontSize: "14px" }}>
              <li>Home</li>
              <li>About Us</li>
              <li>Group of Companies</li>
              <li>Our Business</li>
              <li>Gallery</li>
              <li>Awards</li>
              <li>Carrier</li>
              <li>Blogs</li>
              <li>Industrial Pathshala</li>
              <li>Testimonials</li>
              <li>Franchise Partner</li>
              <li>Feedback Form</li>
              <li>News</li>
              <li>Download</li>
              <li>Franchisee</li>
              <li>Contact Us</li>
            </ul>
          </div>
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold">Contact Us</h5>
            <p style={{ fontSize: "14px" }}>
              F 101 Rudraksh Complex 2, Phase 3, GIDC, Vatva, Nr. Jasoda Nagar
              Cross Road, Ahmedabad, 382445, Gujarat
            </p>
            <p>
              +91-78789 91188 <br />
              +91 12345 67890
            </p>
            <p> info@prismcalibration.com</p>
            <div>
              <a href="#" className="text-white me-3">
                <i className="bi bi-linkedin"></i>
              </a>
              <a href="#" className="text-white me-3">
                <i className="bi bi-instagram"></i>
              </a>
              <a href="#" className="text-white me-3">
                <i className="bi bi-youtube"></i>
              </a>
              <a href="#" className="text-white me-3">
                <i className="bi bi-twitter"></i>
              </a>
              <a href="#" className="text-white">
                <i className="bi bi-pinterest"></i>
              </a>
            </div>
          </div>
        </div>

        <hr className="border-light" />
        <div
          className="d-flex justify-content-between"
          style={{ fontSize: "13px" }}
        >
          <p className="mb-0">
            Copyright 2022 by <b>Prism / eIndustries</b>
          </p>
          <p className="mb-0">
            Privacy Policy | Terms of Service | Purchaser Policy | Sitemap
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
