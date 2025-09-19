import React, { useState } from "react";

function Testimonial() {
  const [index, setIndex] = useState(0);

  const slides = [
    {
      img: "https://i.pravatar.cc/100?img=1",
      text: "Clita Clita Tempor Justo Dolor Ipsum Amet Kasd Amet Duo Justo Duo Duo Labore Sed Sed.",
      name: "Client Name 1",
      profession: "Profession 1",
    },
    {
      img: "https://i.pravatar.cc/100?img=2",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque aliquet felis vel lacus placerat.",
      name: "Client Name 2",
      profession: "Profession 2",
    },
    {
      img: "https://i.pravatar.cc/100?img=3",
      text: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.",
      name: "Client Name 3",
      profession: "Profession 3",
    },
  ];

  const next = () => setIndex((index + 1) % slides.length);
  const prev = () => setIndex((index - 1 + slides.length) % slides.length);

  const slide = slides[index]; // Only active slide

  return (
    <div style={{ textAlign: "center", padding: "40px" }}>
      <p style={{ color: "red", fontWeight: "bold" }}>TESTIMONIAL</p>
      <h2 style={{ fontWeight: "bold" }}>What Our Clients Say!</h2>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "20px",
          marginTop: "30px",
        }}
      >
        <button
          onClick={prev}
          style={{
            background: "red",
            border: "none",
            borderRadius: "50%",
            color: "white",
            padding: "10px 15px",
            cursor: "pointer",
          }}
        >
          ←
        </button>

        <div
          style={{
            width: "400px",
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "20px",
            boxShadow: "0 0 15px rgba(0,0,0,0.1)",
            textAlign: "center",
          }}
        >
          <img
            src={slide.img}
            alt={slide.name}
            style={{ borderRadius: "50%", marginBottom: "10px" }}
          />
          <p>{slide.text}</p>
          <h4 style={{ fontWeight: "bold" }}>{slide.name}</h4>
          <div style={{ color: "gray" }}>{slide.profession}</div>
        </div>

        <button
          onClick={next}
          style={{
            background: "red",
            border: "none",
            borderRadius: "50%",
            color: "white",
            padding: "10px 15px",
            cursor: "pointer",
          }}
        >
          →
        </button>
      </div>
    </div>
  );
}

export default Testimonial;
