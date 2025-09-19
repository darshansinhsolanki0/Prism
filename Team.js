import React, { useState } from "react";

const teamMembers = [
  {
    img: "https://picsum.photos/300/300?1",
    name: "Name of CEO",
    role: "CEO & Founder",
  },
  {
    img: "https://picsum.photos/300/300?2",
    name: "Name of Manager",
    role: "Project Manager",
  },
  {
    img: "https://picsum.photos/300/300?3",
    name: "Name of Engineer",
    role: "Engineer",
  },
  { img: "https://picsum.photos/300/300?4", name: "Person 4", role: "Role 4" },
  { img: "https://picsum.photos/300/300?5", name: "Person 5", role: "Role 5" },
  { img: "https://picsum.photos/300/300?6", name: "Person 6", role: "Role 6" },
];

function Team() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const itemsPerSlide = 3;
  const totalSlides = Math.ceil(teamMembers.length / itemsPerSlide);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const startIndex = currentSlide * itemsPerSlide;
  const visibleMembers = teamMembers.slice(
    startIndex,
    startIndex + itemsPerSlide
  );

  return (
    <div className="container py-5 text-center">
      <p className="text-danger fw-bold mb-1">OUR SERVICES</p>
      <h2 className="fw-bold mb-4">We Provide Best Industrial Services</h2>

      <div className="d-flex align-items-center justify-content-center">
        <button onClick={prevSlide} className="btn btn-danger me-2">
          ←
        </button>

        <div className="row w-100">
          {visibleMembers.map((member, index) => (
            <div className="col" key={index}>
              <img src={member.img} className="w-100 mb-2" alt={member.name} />
              <div className="bg-danger text-white p-2">
                <strong>{member.name}</strong>
                <br />
                <small>{member.role}</small>
              </div>
            </div>
          ))}
        </div>

        <button onClick={nextSlide} className="btn btn-danger ms-2">
          →
        </button>
      </div>
    </div>
  );
}

export default Team;
