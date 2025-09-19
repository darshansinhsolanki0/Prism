import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";

function OurServices() {
  const topServices = [
    {
      img: "https://via.placeholder.com/150",
      title: "Various Process Control Calibration",
    },
    {
      img: "https://via.placeholder.com/150",
      title: "Hospitals Engineering Solution",
    },
    {
      img: "https://via.placeholder.com/150",
      title: "Environmental Projects",
      desc: "Clica erat ipsum et lorem sit clita duo justo magna dolore erat amet",
    },
    {
      img: "https://via.placeholder.com/150",
      title: "Air Monitoring",
    },
  ];

  const bottomServices = [
    {
      img: "https://via.placeholder.com/600x400",
      title: "Test n Measurement",
      desc: "Clica erat ipsum et lorem sit clita duo justo magna dolore erat amet",
    },
    {
      img: "https://via.placeholder.com/600x400",
      title: "eIndustries",
      desc: "Clica erat ipsum et lorem sit clita duo justo magna dolore erat amet",
    },
    {
      img: "https://via.placeholder.com/600x400",
      title: "Industrial Pathshala",
      desc: "Clica erat ipsum et lorem sit clita duo justo magna dolore erat amet",
    },
  ];

  return (
    <>
      <section className="py-5">
        <Container>
          <div className="text-center mb-5">
            <h6 className="text-danger">OUR SERVICES</h6>
            <h2 className="fw-bold">
              We Provide Best Industrial <br /> Services
            </h2>
          </div>

          <Row className="justify-content-center">
            {topServices.map((service, index) => (
              <Col md={3} sm={6} className="mb-4" key={index}>
                <Card className="shadow border-0 h-100 text-center">
                  <Card.Img
                    variant="top"
                    src={service.img}
                    style={{ height: "150px", objectFit: "cover" }}
                  />
                  <Card.Body>
                    <Card.Title>{service.title}</Card.Title>
                    {service.desc && (
                      <Card.Text className="small">{service.desc}</Card.Text>
                    )}
                    <Button variant="danger">Read More</Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <section>
        <Container fluid>
          <Row>
            {bottomServices.map((service, index) => (
              <Col md={4} key={index} className="p-0">
                <div
                  className="text-white d-flex flex-column justify-content-end p-4"
                  style={{
                    backgroundImage: `url(${service.img})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    height: "350px",
                  }}
                >
                  <h5 className="fw-bold">{service.title}</h5>
                  <p className="small">{service.desc}</p>
                  <Button variant="danger" size="sm">
                    Discover →
                  </Button>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
    </>
  );
}

export default OurServices;
