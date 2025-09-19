import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import {
  FaClock,
  FaUsers,
  FaCogs,
  FaRedo,
  FaHandshake,
  FaBullseye,
  FaBuilding,
  FaMapMarkerAlt,
  FaFlask,
} from "react-icons/fa";

function AboutPage() {
  const statsData = [
    { icon: <FaClock />, title: "20+ Years", desc: "of Operations Since 2004" },
    { icon: <FaUsers />, title: "3000+", desc: "Satisfied customer" },
    { icon: <FaCogs />, title: "750+", desc: "Accurate Instruments" },
    { icon: <FaRedo />, title: "96%", desc: "Repeat Clients" },
    {
      icon: <FaHandshake />,
      title: "150+",
      desc: "Tie-up with Mfrs, Dealers, Distributors, Consultants, & Importers",
    },
    {
      icon: <FaBullseye />,
      title: "15 Lacs+",
      desc: "Instruments Calibrated Onsite",
    },
    { icon: <FaBuilding />, title: "200+", desc: "Associate Companies" },
    { icon: <FaMapMarkerAlt />, title: "06+", desc: "Location in Gujarat" },
    {
      icon: <FaFlask />,
      title: "Huge Scope of NABL",
      desc: "Calibration & Env. Testing Lab",
    },
  ];

  return (
    <>
      <section id="about" className="py-5">
        <Container>
          <Row className="align-items-center">
            <Col md={6} className="text-center">
              <img
                src="https://via.placeholder.com/400x300"
                alt="Factory"
                className="img-fluid rounded mb-4"
              />
              <img
                src="https://via.placeholder.com/200x250"
                alt="Engineer Cartoon"
                className="img-fluid"
              />
            </Col>

            <Col md={6}>
              <h5 className="text-danger">ABOUT US</h5>
              <h2 className="fw-bold">Prism Group of Company</h2>

              <Row className="my-3 text-center">
                <Col>
                  <div>
                    <div className="text-danger fs-1">⚙</div>
                    <p className="fw-semibold mb-0">Services</p>
                  </div>
                </Col>
                <Col>
                  <div>
                    <div className="text-danger fs-1">🔧</div>
                    <p className="fw-semibold mb-0">Trading Of Instruments</p>
                  </div>
                </Col>
                <Col>
                  <div>
                    <div className="text-danger fs-1">💻</div>
                    <p className="fw-semibold mb-0">eIndustries</p>
                  </div>
                </Col>
              </Row>

              <p>
                <strong>Prism Eco System For Industries... Since 2004</strong>
                <br />
                When the highest precision of test results, measuring
                instruments and calibration services from Prism Calibration
                centre is the first choice.
              </p>

              <Row className="align-items-center">
                <Col md={3} className="bg-primary text-white text-center py-4">
                  <h3 className="fw-bold mb-0">17+</h3>
                  <small>Years Of Experience</small>
                </Col>
                <Col md={9}>
                  <ul className="list-unstyled mb-0">
                    <li>✔ Calibration</li>
                    <li>✔ Validation</li>
                    <li>✔ Environment, Health & Safety</li>
                    <li>✔ QMS & Audit</li>
                    <li>✔ Liasoning</li>
                  </ul>
                </Col>
              </Row>
            </Col>
          </Row>
        </Container>
      </section>

      <div className="bg-danger text-white py-5">
        <Container>
          <Row className="text-center">
            {statsData.map((stat, index) => (
              <Col key={index} md={4} lg={2} className="mb-4">
                <div
                  className="rounded-circle border border-white d-flex align-items-center justify-content-center mx-auto mb-3"
                  style={{ width: "70px", height: "70px", fontSize: "24px" }}
                >
                  {stat.icon}
                </div>
                <h6 className="fw-bold">{stat.title}</h6>
                <p className="small mb-0">{stat.desc}</p>
              </Col>
            ))}
          </Row>
        </Container>
      </div>
    </>
  );
}

export default AboutPage;
