import React, { useEffect, useState } from "react";
import testimonialsData from "../data/happy.json";

const Happy = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setTestimonials(testimonialsData);
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return <h2>Loading Smilers...</h2>;
  }

   return (
    <section
      style={{
        background: "#f3f3f3",
        padding: "30px 50px",
      }}
    >
        <div style={{
            display:"flex",
            justifyContent:"center",
        }}> 
            <h2 className="heading">Happy Smilers!</h2>
        </div>
      <div
        style={{
          display: "flex",
          gap: "16px",
          overflowX: "auto",
          justifyContent: "center",
          flexWrap: "wrap",
          marginTop:"40px",
        }}
      >
        {testimonials.map((item, index) => (
          <div
            key={index}
            style={{
              width: "180px",
              height: "310px",
              borderRadius: "8px",
              padding: "12px",
              background:
                "linear-gradient(135deg,#c36cff 0%,#b258ff 45%,#d08dff 100%)",
              position: "relative",
              boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
              overflow: "hidden",
            }}
          >
            {/* Logo */}
            <div
              style={{
                textAlign: "right",
                color: "#fff",
                fontWeight: "700",
                fontSize: "22px",
                marginBottom: "10px",
              }}
            >
              whistle
            </div>

            {/* Image */}
            <div
              style={{
                position: "relative",
                height: "190px",
                borderRadius: "8px",
                overflow: "hidden",
                background: "#fff",
              }}
            >
              <img
                src={item.image}
                alt=""
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />

              {/* Top Quote */}
              <div
                style={{
                  position: "absolute",
                  top: "8px",
                  left: "10px",
                  color: "#fff",
                  fontSize: "45px",
                  fontWeight: "bold",
                }}
              >
                "
              </div>

              {/* Bottom Quote */}
              <div
                style={{
                  position: "absolute",
                  bottom: "-20px",
                  right: "10px",
                  color: "#fff",
                  fontSize: "90px",
                  fontWeight: "bold",
                  lineHeight: 1,
                }}
              >
                ”
              </div>
            </div>

            {/* Content */}
            <div
              style={{
                marginTop: "15px",
                color: "#fff",
              }}
            >
              <h3
                style={{
                  fontSize: "14px",
                  fontWeight: "800",
                  margin: 0,
                  textTransform: "uppercase",
                }}
              >
                {item.name}
              </h3>

              <p
                style={{
                  fontSize: "12px",
                  marginTop: "4px",
                  opacity: 0.9,
                  fontWeight: "600",
                }}
              >
                {item.company}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Happy;