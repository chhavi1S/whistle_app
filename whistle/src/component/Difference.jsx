import img4 from "../assets/img-4.png"
const Difference = () => {
  const features = [
    {
      icon: "🦷",
      title: "Next-Gen",
      description:
        "Crafted with top-notch 3D printing, laser tech, and Zendura FLX material.",
    },
    {
      icon: "📈",
      title: "Hassle-Free",
      description:
        "Predictable, comfortable & lifestyle-friendly for an easy smile transformation.",
    },
    {
      icon: "🤝",
      title: "Transparent Pricing",
      description:
        "Everything's included - from scans to aligners, doctor consults, and retainers - no hidden costs.",
    },
  ];

  return (
    <section
      style={{
        background: "#edf5fa",
        padding: "80px 70px",
      }}
    >
      <div
        style={{
          maxWidth: "998px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          
          gap: "40px",
          flexWrap: "wrap",
        }}
      >
        {/* Left Side */}
        <div
          style={{
            background: "#fff",
            padding: "0px 21px",
            borderRadius: "16px",
            flex: "1",
            minWidth: "350px",
          }}
        >
          <h2 className="heading"
            style={{
           
              display:"flex",
              justifyContent:"center",
              color: "#222",
            }}
          >
            The Whistle Difference
          </h2>

          {features.map((item, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                gap: "20px",
                justifyContent:"space-between",
                alignItems:"center",
                
              }}
            >
              <div
                style={{
                  fontSize: "42px",
                }}
              >
                {item.icon}
              </div>

              <div>
                <h3
                  style={{
                    marginBottom: "-13px",
                    color: "#222",
                  }}
                >
                  {item.title}
                </h3>

                <p
                  style={{
                    color: "#666",
                    lineHeight: "1.6",
                  }}
                >
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Right Side Image */}
        <div
          style={{
            flex: "1",
            minWidth: "350px",
          }}
        >
          <img
            src={img4}
            alt="Whistle Difference"
            style={{
              width: "100%",
              borderRadius: "16px",
              display: "block",
              height:"450px",
            }}
          />
        </div>
      </div>
    </section>
  );
};

export default Difference;