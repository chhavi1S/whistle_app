import img from "../assets/img-5.png"
import { useState } from "react";
const Doctor = () => {
  const [hover, setHover] = useState(false);
  return (
    <section
      style={{
        background: "#eef5f8",
        padding: "60px 80px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "50px",
      }}
    >
      
      <div style={{ flex: 1 }}>
        <h2 className="heading"
          style={{
            
            color: "#222",
            marginBottom: "20px",
          }}
        >
          We are Doctor-led, not
          <br />
          direct-to-customer
        </h2>

        <p
          style={{
            color: "#666",
            fontSize: "16px",
            lineHeight: "1.7",
            maxWidth: "450px",
            marginBottom: "25px",
          }}
        >
          We don't offer direct-to-customer invisible aligners.
          We treat you in a Dental clinic with an Orthodontist.
          Aligners are just the beginning; we ensure
          comprehensive treatment in view of your oral anatomy.
        </p>

        <button
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          style={{
            background: hover ? "#7c3aed" : "#8b5cf6",
            color: "#fff",
            border: "none",
            padding: "14px 32px",
            borderRadius: "4px",
            cursor: "pointer",
            fontWeight: "600",
            transform: hover ? "scale(1.08)" : "scale(1)",
            transition: "all 0.3s ease",
            boxShadow: hover
              ? "0 0 25px rgba(139, 92, 246, 0.8), 0 0 50px rgba(139, 92, 246, 0.5)"
              : "0 4px 10px rgba(139, 92, 246, 0.3)",
          }}
        >
          Get a Callback
        </button>
      </div>

      {/* Right Image */}
      <div style={{ flex: 1 }}>
        <img
          src={img}
          alt="Doctor"
          style={{
            width: "100%",
            display: "block",
            objectFit: "cover",
          }}
        />
      </div>
    </section>
  );
};

export default Doctor;