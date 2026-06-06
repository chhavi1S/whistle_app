import React from "react";
import { useState } from "react";


import img1 from "../assets/why-1.png";
import img2 from "../assets/why-2.png";
import img3 from "../assets/why-3.png";
import img4 from "../assets/why-4.png";

const Why = () => {
const [hoveredIndex, setHoveredIndex] = useState(null);
  const features = [
    {
      img: img1,
      title: "Custom-made & invisible",
      desc: "Tailored for your teeth and smile with a clear, discreet appearance.",
    },
    {
      img: img2,
      title: "Predictable results",
      desc: "Advanced 3D modeling and AI-powered planning for precise and predictable results.",
    },
    {
      img: img3,
      title: "Partnership with Clove Dental",
      desc: "Led by highly experienced Orthodontists that have corrected over 2 lakh smiles.",
    },
    {
      img: img4,
      title: "Unlimited Aligners*",
      desc: "Unlimited aligners and doctor consults at no extra cost.",
    },
  ];

  return (
    <section
      style={{
        padding: "50px 5%",
        background: "#f4f4f4",
      }}
    >
      <h2
        className="heading"
        style={{
          textAlign: "center",

          color: "#111",
          marginBottom: "50px",
        }}
      >
        Why Whistle?
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {features.map((item, index) => (
          <div
            key={index}
            style={{
              background: "#dfe7ee",
              borderRadius: "16px",
              overflow: "hidden",
            }}
          >
            <img
  src={item.img}
  alt={item.title}
  onMouseEnter={() => setHoveredIndex(index)}
  onMouseLeave={() => setHoveredIndex(null)}
  style={{
    width: "100%",
    height: "230px",
    objectFit: "cover",
    display: "block",
    transition: "transform 0.3s ease",
    transform: hoveredIndex === index ? "scale(1.05)" : "scale(1)",
  }}
/>

            <div
              style={{
                padding: "14px 10px",
              }}
            >
              <h3
                style={{
                  fontSize: "20px",
                  fontWeight: "700",
                  color: "#111",
                  marginBottom: "12px",
                  lineHeight: "1.2",
                }}
              >
                {item.title}
              </h3>

              <p
                style={{
                  fontSize: "14px",
                  color: "#4b5563",
                  lineHeight: "1.7",
                  margin: 0,
                }}
              >
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Why;
