import React from "react";
import { Container, Button } from "react-bootstrap";

const Home = () => {
  return (
    <section
      id="home"
      className="d-flex align-items-center text-center text-white"
      style={{
        height: "90vh",
        background: "url('./assets/D1.jpg') no-repeat center center/cover",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(0, 0, 0, 0.4)", // dark transparent overlay
          zIndex: 1,
        }}
      ></div>

      <Container style={{ zIndex: 2, position: "relative" }}>
        <h5 className="fw-bold">PROVIDING PATH BREAKING SOLUTIONS TO</h5>
        <h1
          className="display-4 fw-bold"
          style={{
            textShadow: "2px 2px 6px rgba(0,0,0,0.8)",
            fontSize: "3rem",
          }}
        >
          Industries For Making Them <br /> Future Ready
        </h1>
        <Button variant="danger" size="lg" className="mt-3">
          Explore More
        </Button>
      </Container>
    </section>
  );
};

export default Home;
