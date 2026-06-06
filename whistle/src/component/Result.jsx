import React from "react";
import before1 from "../assets/before-1.png"
import after1 from "../assets/after-1.png"
import before2 from "../assets/before-2.png"
import after2 from "../assets/after-2.png"
import before3 from "../assets/before-3.png"
import after3 from "../assets/after-3.png"
import before4 from "../assets/before-4.png"
import after4 from "../assets/after-4.png"
const Result = () => {
 const cases = [
  {
    img: before1,
    after: after1,
    concern: "Gaps",
    duration: "8 months",
  },
  {
    img: before2,
    after: after2,
    concern: "Crooked Teeth",
    duration: "8 months",
  },
  {
    img: before3,
    after: after3,
    concern: "Open Bite",
    duration: "8 months",
  },
  {
    img: before4,
    after: after4,
    concern: "Protruding Teeth",
    duration: "8 months",
  },
];

  return (
    <section
      style={{
        padding: "60px 20px",
        background: "#f5f5f5",
      }}
    >
      {/* Heading */}
      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        <h2 className="heading"
          style={{
           
            color: "#1f2937",
            marginBottom: "12px",
          }}
        >
          Results You'll Love
        </h2>

        
      </div>

      {/* Cards */}
      <div
        style={{
          display: "flex",
          gap: "20px",
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        {cases.map((item, index) => (
          <div
            key={index}
            style={{
              width: "260px",
              background: "#eef3f7",
              borderRadius: "8px",
              padding: "10px",
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                display: "flex",
                gap: "4px",
              }}
            >
              <div style={{ flex: 1 }}>
                <img
                  src={item.img}
                  alt="Before"
                  style={{
                    width: "100%",
                    height: "120px",
                    objectFit: "cover",
                    borderRadius: "4px",
                  }}
                />
                <p style={{ textAlign: "center", marginTop: "8px" }}>
                  Before
                </p>
              </div>
              

              <div style={{ flex: 1 }}>
                <img
                  src={item.after}
                  alt="After"
                  style={{
                    width: "100%",
                    height: "120px",
                    objectFit: "cover",
                    borderRadius: "4px",
                  }}
                />
                <p style={{ textAlign: "center", marginTop: "8px" }}>
                  After
                </p>
              </div>
            </div>

            <div
              style={{
                borderTop: "1px solid #d6dde4",
                marginTop: "12px",
                paddingTop: "12px",
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <span>Concern</span>
              <span>{item.concern}</span>
            </div>

            <div
              style={{
                borderTop: "1px solid #d6dde4",
                marginTop: "12px",
                paddingTop: "12px",
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <span>Treatment Duration</span>
              <span>{item.duration}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Result;