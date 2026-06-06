import { useState } from "react";
import logo from "../assets/logo.png";
import banner from "../assets/hero-01.png";
import { BiPhoneCall } from "react-icons/bi";

const Hero = () => {
  const [selectedOption, setSelectedOption] = useState("");
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [isHover, setIsHover] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleSubmit = () => {
    if (!name || !mobile) {
      alert("Please fill all fields");
      return;
    }

    alert("Form Submitted Successfully!");
  };

  return (
    <div style={{ fontFamily: "Arial, sans-serif", background: "#fff" }}>
      {/* Header */}
      <header
        style={{
          padding: "15px 70px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          background: "#fff",
        }}
      >
        <img src={logo} alt="logo" style={{ height: "65px" }} />

        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            background: isHovered ? "#7c3aed" : "#a56de2",
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            fontSize: "20px",
            transition: "all 0.3s ease",
            transform: isHovered ? "scale(1.15)" : "scale(1)",
            boxShadow: isHovered
              ? "0 0 15px rgba(139,92,246,0.8)"
              : "0 4px 8px rgba(0,0,0,0.15)",
          }}
        >
          <BiPhoneCall />
        </div>
      </header>

      {/* Offer Bar */}
      <div
        style={{
          background: "linear-gradient(to right,#d5f0c8,#cfeff4)",
          textAlign: "center",
          padding: "8px",
          fontSize: "12px",
        }}
      >
        Starting at ₹47,999. Hurry! Offer ends soon.
      </div>

      {/* Hero Section */}
      <section
        style={{
          background: "#f8f5fc",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "20px 145px",
          flexWrap: "wrap",
        }}
      >
        <div style={{ maxWidth: "700px" }}>
          <h1
            style={{
              fontSize: "36px",
              fontWeight: "800",
              color: "#222",
              marginBottom: "20px",
              lineHeight: "1.2",
            }}
          >
            Invisible Aligners for a dream smile
          </h1>

          <p
            style={{
              fontSize: "20px",
              color: "#333",
              lineHeight: "1.6",
            }}
          >
            Book a Scan and avail a free
            <br />
            Orthodontist Consult{" "}
            <span style={{ color: "#9c74e6", fontWeight: "600" }}>
              worth ₹1500
            </span>
          </p>
        </div>

        <img
          src={banner}
          alt="woman"
          style={{
            width: "320px",
            maxWidth: "100%",
            borderRadius: "10px",
          }}
        />
      </section>

      {/* Form Section */}
      <section
        style={{
          textAlign: "center",
          padding: "50px 30px",
        }}
      >
        <h2
          style={{
            fontSize: "28px",
            marginBottom: "25px",
            color: "#222",
          }}
        >
          Do you have Teeth Gaps or Crooked Teeth?
        </h2>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "40px",
            marginBottom: "30px",
          }}
        >
          <label>
            <input
              type="radio"
              value="yes"
              checked={selectedOption === "yes"}
              onChange={(e) => setSelectedOption(e.target.value)}
            />{" "}
            Yes
          </label>

          <label>
            <input
              type="radio"
              value="no"
              checked={selectedOption === "no"}
              onChange={(e) => setSelectedOption(e.target.value)}
            />{" "}
            No
          </label>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          <input
            type="text"
            placeholder="Ajay Kumar"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{
              width: "260px",
              padding: "12px",
              border: "1px solid #ccc",
              borderRadius: "4px",
              outline: "none",
            }}
          />

          <input
            type="text"
            placeholder="+91 Mobile Number*"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            style={{
              width: "260px",
              padding: "12px",
              border: "1px solid #ccc",
              borderRadius: "4px",
              outline: "none",
            }}
          />

          <button
            onClick={handleSubmit}
            onMouseEnter={() => setIsHover(true)}
            onMouseLeave={() => setIsHover(false)}
            style={{
              width: "260px",
              padding: "12px",
              border: "none",
              borderRadius: "4px",
              background: isHover ? "#a885e6" : "#c0a2f0",
              color: "#fff",
              fontWeight: "600",
              cursor: "pointer",
              transition: "all 0.3s ease",
              transform: isHover ? "scale(1.05)" : "scale(1)",
            }}
          >
            Book a Free Scan
          </button>
        </div>

        <div
          style={{
            marginTop: "15px",
            fontSize: "12px",
            color: "#777",
          }}
        >
          <input type="checkbox" /> I hereby consent to receive calls/messages
          from Whistle and its partners.
        </div>
      </section>
    </div>
  );
};

export default Hero;
