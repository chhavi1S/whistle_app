import React from "react";

const steps = [
  {
    id: "01",
    title: "Scan",
    description:
      "We'll use an AI-powered scanner to assess your smile.",
  },
  {
    id: "02",
    title: "Plan",
    description:
      "Our orthodontic design team creates your personalized treatment plan.",
  },
  {
    id: "03",
    title: "Fabricate",
    description:
      "Your custom aligners begin production.",
  },
  {
    id: "04",
    title: "Wear",
    description:
      "Your aligners are shipped and monitored through virtual check-ins.",
  },
];

const Steps = () => {
  return (
    <section
      style={{
        backgroundColor: "#eef5f7",
        padding: "60px 20px",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          backgroundColor: "#fff",
          borderRadius: "12px",
          padding: "40px",
          maxWidth: "1000px",
          width: "100%",
          display: "flex",
          gap: "40px",
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        {/* Left Content */}
        <div style={{ flex: "1", minWidth: "300px" }}>
          <h2 className="heading"
            style={{
             
              color: "#1f2937",
              marginBottom: "30px",
              lineHeight: "1.2",
            }}
          >
            Get your perfect smile in <br />
            simple steps
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "24px",
            }}
          >
            {steps.map((step) => (
              <div key={step.id}>
                <div
                  style={{
                    width: "34px",
                    height: "34px",
                    borderRadius: "50%",
                    border: "2px solid #4f46e5",
                    color: "#4f46e5",
                    fontWeight: "600",
                    fontSize: "14px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "10px",
                  }}
                >
                  {step.id}
                </div>

                <h4
                  style={{
                    margin: "0 0 8px",
                    fontSize: "18px",
                    fontWeight: "600",
                    color: "#111827",
                  }}
                >
                  {step.title}
                </h4>

                <p
                  style={{
                    margin: 0,
                    fontSize: "14px",
                    color: "#6b7280",
                    lineHeight: "1.6",
                  }}
                >
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Image */}
        <div
          style={{
            flex: "0 0 320px",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              position: "relative",
              width: "320px",
              height: "220px",
              borderRadius: "10px",
              overflow: "hidden",
            }}
          >
            <img
              src="/images/dentist.jpg"
              alt="Smile treatment"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />

            {/* Play Button */}
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                width: "60px",
                height: "60px",
                borderRadius: "50%",
                backgroundColor: "rgba(255,255,255,0.9)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
            >
              <div
                style={{
                  width: 0,
                  height: 0,
                  borderTop: "10px solid transparent",
                  borderBottom: "10px solid transparent",
                  borderLeft: "16px solid #4f46e5",
                  marginLeft: "4px",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Steps;