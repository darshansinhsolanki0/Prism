import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";

function Header() {
  return (
    <div
      style={{
        background: "#002147",
        color: "#fff",
        fontSize: "14px",
        padding: "5px 0",
      }}
    >
      <Container fluid>
        <Row>
          <Col className="d-flex align-items-center">
            <span>Follow Us: </span>
            <a href="#" className="text-white ms-2">
              <FaFacebookF />
            </a>
            <a href="#" className="text-white ms-2">
              <FaTwitter />
            </a>
            <a href="#" className="text-white ms-2">
              <FaLinkedinIn />
            </a>
            <a href="#" className="text-white ms-2">
              <FaInstagram />
            </a>
            <a href="#" className="text-white ms-2">
              <FaYoutube />
            </a>
          </Col>
          <Col className="text-end">
            <span
              style={{
                background: "#e31837",
                padding: "5px 10px",
                borderRadius: "3px",
              }}
            >
              Call us: +91-78789 91188
            </span>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Header;
