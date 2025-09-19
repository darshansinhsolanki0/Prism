import React, { useState } from "react";

const ClientCarousel = () => {
  const clients = [
    { id: 1, name: "Adani", logo: "/logos/adani.png" },
    { id: 2, name: "Sintex", logo: "/logos/sintex.png" },
    { id: 3, name: "TATA", logo: "/logos/tata.png" },
    { id: 4, name: "L&T", logo: "/logos/lt.png" },
    { id: 5, name: "Reliance", logo: "/logos/reliance.png" },
    { id: 6, name: "Arvind", logo: "/logos/arvind.png" },
  ];

  const [index, setIndex] = useState(0);
  const visibleLogos = 4;

  const handlePrev = () => {
    setIndex((prev) => (prev === 0 ? clients.length - visibleLogos : prev - 1));
  };

  const handleNext = () => {
    setIndex((prev) => (prev >= clients.length - visibleLogos ? 0 : prev + 1));
  };

  return (
    <div className="container-fluid bg-danger text-white py-5">
      <h6 className="text-center">WE WORK WITH</h6>
      <h2 className="text-center fw-bold mb-4">Our Valued Clients</h2>

      <div className="d-flex align-items-center justify-content-center mb-3">
        <button
          className="btn btn-light rounded-circle me-3"
          onClick={handlePrev}
        >
          &#8592;
        </button>

        <div className="d-flex gap-3">
          {clients.slice(index, index + visibleLogos).map((client) => (
            <div
              key={client.id}
              className="bg-white rounded shadow d-flex align-items-center justify-content-center p-3"
              style={{ width: "150px", height: "100px" }}
            >
              <img
                src={client.logo}
                alt={client.name}
                className="img-fluid"
                style={{ maxHeight: "80px", objectFit: "contain" }}
              />
            </div>
          ))}
        </div>

        <button
          className="btn btn-light rounded-circle ms-3"
          onClick={handleNext}
        >
          &#8594;
        </button>
      </div>

      <p className="text-center fw-bold">
        And More Than 2200+ Satisfied Customers
      </p>
    </div>
  );
};

export default ClientCarousel;
