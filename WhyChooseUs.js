import React from "react";
import { Container, Row, Col, Image } from "react-bootstrap";
import { FaCheckCircle } from "react-icons/fa";

function WhyChooseUs() {
  return (
    <Container className="my-5">
      <Row className="align-items-center">
        <Col md={6} className="mb-4 mb-md-0">
          <Image
            src="your-image.jpg" // <-- Tamari image path muki do
            alt="Workers"
            fluid
            rounded
          />
        </Col>

        <Col md={6}>
          <p className="text-danger fw-bold">WHY CHOOSING US!</p>
          <h2 className="fw-bold mb-4">
            Few Reasons Why People <br /> Choosing Us!
          </h2>
          <p>
            Founded in the year 2004, “Prism Calibration Center”, have earned a
            tremendous reputation in the industry by providing services in the
            areas of Calibration, Validation, Environment Audit, Instant Supply
            and Work Optimization.
          </p>

          <ul className="list-unstyled mt-4">
            <li className="d-flex align-items-start mb-3">
              <FaCheckCircle className="text-danger fs-4 me-3" />
              <div>
                <h5 className="fw-bold">NABL Approved Calibration</h5>
                <p className="mb-0 text-muted">
                  Clita erat ipsum et lorem et sit, sed stet lorem sit clita duo
                  justo magna.
                </p>
              </div>
            </li>
            <li className="d-flex align-items-start mb-3">
              <FaCheckCircle className="text-danger fs-4 me-3" />
              <div>
                <h5 className="fw-bold">Technically Advanced Warehouse</h5>
                <p className="mb-0 text-muted">
                  Clita erat ipsum et lorem et sit, sed stet lorem sit clita duo
                  justo magna.
                </p>
              </div>
            </li>
            <li className="d-flex align-items-start mb-3">
              <FaCheckCircle className="text-danger fs-4 me-3" />
              <div>
                <h5 className="fw-bold">We Care for Your Time & Quality.</h5>
                <p className="mb-0 text-muted">
                  Clita erat ipsum et lorem et sit, sed stet lorem sit clita duo
                  justo magna.
                </p>
              </div>
            </li>
            <li className="d-flex align-items-start">
              <FaCheckCircle className="text-danger fs-4 me-3" />
              <div>
                <h5 className="fw-bold">Experienced Workers</h5>
                <p className="mb-0 text-muted">
                  Clita erat ipsum et lorem et sit, sed stet lorem sit clita duo
                  justo magna.
                </p>
              </div>
            </li>
          </ul>
        </Col>
      </Row>
    </Container>
  );
}

export default WhyChooseUs;
