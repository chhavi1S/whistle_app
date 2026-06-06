import React, { useState } from "react";

const Footer = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "What are Aligners?",
      answer:
        "Aligners are clear, removable trays that gradually straighten your teeth.",
    },
    {
      question: "How do Aligners work?",
      answer:
        "Aligners apply gentle pressure to move your teeth into their desired position.",
    },
    {
      question: "Can any dentist do irregular teeth treatment?",
      answer:
        "Treatment should be supervised by a qualified orthodontist for the best results.",
    },
    {
      question: "Are there any restrictions on eating or drinking?",
      answer:
        "Remove your aligners before eating or drinking anything except water.",
    },
    {
      question: "How long does the treatment take?",
      answer:
        "Treatment duration varies depending on the complexity of the case.",
    },
  ];

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div>
      {/* FAQ SECTION */}
      <section
        style={{
          background: "#f5f5f5",
          padding: "80px 8%",
        }}
      >
        <h2 className="heading"
          style={{
            textAlign: "center",
            marginBottom: "50px",
           
          }}
        >
          <span style={{ color: "#8b5cf6" }}>Got Questions?</span> We've got
          answers
        </h2>

        {faqs.map((faq, index) => (
          <div
            key={index}
            style={{
              borderBottom: "1px solid #ddd",
              padding: "20px 0",
            }}
          >
            <div
              onClick={() => toggleAccordion(index)}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                cursor: "pointer",
                fontWeight: "600",
                fontSize: "16px",
              }}
            >
              <span>{faq.question}</span>
              <span style={{ fontSize: "24px" }}>
                {openIndex === index ? "−" : "+"}
              </span>
            </div>

            {openIndex === index && (
              <p
                style={{
                  marginTop: "15px",
                  color: "#666",
                  lineHeight: "1.7",
                }}
              >
                {faq.answer}
              </p>
            )}
          </div>
        ))}
      </section>

      {/* FOOTER */}
      <footer
        style={{
          background: "#071018",
          color: "#fff",
          padding: "60px 8%",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
            gap: "40px",
          }}
        >
          {/* Quick Links */}
          <div>
            <h3 style={{ marginBottom: "20px" }}>Quick Links</h3>

            <p style={{ marginBottom: "10px" }}>Home</p>
            <p style={{ marginBottom: "10px" }}>Book a Free Scan</p>
            <p style={{ marginBottom: "10px" }}>How it Works</p>
            <p style={{ marginBottom: "10px" }}>Range of Aligners</p>
            <p style={{ marginBottom: "10px" }}>Aligners vs Braces</p>
            <p>FAQs</p>
          </div>

          {/* Contact */}
          <div>
            <h3 style={{ marginBottom: "20px" }}>Get in Touch Now!</h3>

            <p style={{ marginBottom: "10px" }}>
              📞 011-6832-8350
            </p>

            <p>
              ✉️ support@whistle.in
            </p>
          </div>

          {/* Social */}
          <div>
            <h3 style={{ marginBottom: "20px" }}>Follow us on</h3>

            <div
              style={{
                display: "flex",
                gap: "15px",
                fontSize: "22px",
              }}
            >
              <span>📷</span>
              <span>f</span>
              <span>✕</span>
            </div>
          </div>

          {/* Policies */}
          <div>
            <p style={{ marginBottom: "15px" }}>Privacy Policy</p>
            <p>Terms of Service</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;