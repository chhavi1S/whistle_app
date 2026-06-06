import React, { useState } from "react";

const Sets = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const comparisonData = [
    {
      feature: "Easy to complex cases",
      whistle: "Yes, mild to complex",
      other: "No, only mild to moderate",
    },
    {
      feature: "Clear-cut Pricing",
      whistle: "✔",
      other: "✖",
    },
    {
      feature: "Aligner Change",
      whistle: "Every 10 days",
      other: "Every 2 weeks",
    },
    {
      feature: "Clinical Partnership",
      whistle: "✔",
      other: "✖",
    },
    {
      feature: "Movement Between Cities",
      whistle: "✔",
      other: "✖",
    },
    {
      feature: "Complimentary Teeth Scaling",
      whistle: "✔",
      other: "✖",
    },
  ];

  return (
    <section
      style={{
        background: "#f5f5f5",
        padding: "60px 20px",
      }}
    >
      <h2
        className="heading"
        style={{
          textAlign: "center",
          marginBottom: "40px",
          color: "#222",
        }}
      >
        What sets Whistle apart?
      </h2>

      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          background: "#fff",
          borderRadius: "16px",
          overflow: "hidden",
          border: "1px solid #e5e5e5",
        }}
      >
        {comparisonData.map((item, index) => (
          <div key={index}>
            <div
              onClick={() =>
                setOpenIndex(openIndex === index ? null : index)
              }
              style={{
                display: "grid",
                gridTemplateColumns: "2.5fr 1fr 1fr",
                minHeight: "56px",
                alignItems: "center",
                cursor: "pointer",
                borderBottom: "1px solid #eee",
              }}
            >
              <div
                style={{
                  padding: "20px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                {item.feature}

                <span
                  style={{
                    transition: "0.3s",
                    transform:
                      openIndex === index
                        ? "rotate(180deg)"
                        : "rotate(0deg)",
                  }}
                >
                  ⌄
                </span>
              </div>

              <div
                style={{
                  background: "#edf4fa",
                  height: "100%",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                {item.whistle}
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                {item.other}
              </div>
            </div>

            {openIndex === index && (
              <div
                style={{
                  padding: "20px",
                  background: "#fafafa",
                  color: "#666",
                }}
              >
                Additional details about <b>{item.feature}</b>.
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Sets;