import React from "react";

const Menu = () => {
  return (
    <header className="shadow-sm sticky-top bg-white">
      <div className="container-fluid d-flex align-items-center justify-content-between px-0">
        <div className="bg-danger d-flex align-items-center px-4 py-2">
          <a
            href="#home"
            className="d-flex align-items-center text-decoration-none"
          >
            <img
              src="../assets/Logo.jpg"
              alt="logo"
              height="40"
              className="me-2"
            />
            <span className="fw-bold text-white fs-5">Prism</span>
          </a>
        </div>

        <nav className="flex-grow-1 d-flex justify-content-end">
          <ul className="nav align-items-center fw-semibold">
            <li className="nav-item">
              <a href="#home" className="nav-link text-danger px-3">
                Home
              </a>
            </li>

            <li className="nav-item">
              <a href="#about" className="nav-link text-dark px-3">
                About Us
              </a>
            </li>

            <li className="nav-item dropdown">
              <a
                href="#companies"
                className="nav-link dropdown-toggle text-dark px-3"
                role="button"
                data-bs-toggle="dropdown"
              >
                Group of Companies
              </a>
              <ul className="dropdown-menu">
                <li>
                  <a className="dropdown-item" href="#prism-calibration">
                    Prism Calibration Centre
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#pharmatech">
                    Prism Pharmatech Solutions
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#test-measurement">
                    Prism Test And Measurement Pvt Ltd
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#ehs">
                    Prism Ehs Centre
                  </a>
                </li>
              </ul>
            </li>

            <li className="nav-item dropdown">
              <a
                href="#business"
                className="nav-link dropdown-toggle text-dark px-3"
                role="button"
                data-bs-toggle="dropdown"
              >
                Our Business
              </a>
              <ul className="dropdown-menu">
                <li>
                  <a className="dropdown-item" href="#test">
                    Test and Measurement
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#eindustries">
                    eIndustries
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#pathshala">
                    Industrial Pathshala
                  </a>
                </li>
              </ul>
            </li>

            <li className="nav-item">
              <a href="#gallery" className="nav-link text-dark px-3">
                Gallery
              </a>
            </li>

            <li className="nav-item">
              <a href="#awards" className="nav-link text-dark px-3">
                Awards
              </a>
            </li>

            <li className="nav-item">
              <a href="#career" className="nav-link text-dark px-3">
                Career
              </a>
            </li>

            <li className="nav-item">
              <a href="#blogs" className="nav-link text-dark px-3">
                Blogs
              </a>
            </li>

            <li className="nav-item">
              <a href="#franchise" className="nav-link text-dark px-3">
                Franchise
              </a>
            </li>

            <li className="nav-item">
              <a href="#patshala" className="nav-link text-dark px-3">
                Industrial Pathshala
              </a>
            </li>

            <li className="nav-item ms-2">
              <a
                href="#contact"
                className="btn btn-danger text-white px-4 fw-bold"
              >
                Contact Us
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Menu;
