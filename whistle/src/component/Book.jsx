import React from 'react'
import img from "../assets/img-2.png"
import img3 from "../assets/img-3.png"

const Book = () => {
  return (
   <>
  {/* Clinic Card */}
  <section
    style={{
      padding: "40px 70px",
      background: "#fff",
    }}
  >
    <div
      style={{
        background: "#eef5fa",
        borderRadius: "16px",
        padding: "30px 90px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
      }}
    >
      <div>
        <h2
          style={{
            fontSize: "28px",
            fontWeight: "600",
            color: "#222",
            lineHeight: "1.5",
          }}
        >
          Book a Free 3D Teeth Scan and Orthodontist Consult in a
          <br />
          Clove Dental Clinic near you.
        </h2>
      </div>

      <div style={{ textAlign: "center" }}>
        <img
          src={img}
          alt="clove"
          style={{ marginTop: "30px" }}
        />

        <p
          style={{
            color: "#9c74e6",
            cursor: "pointer",
            fontWeight: "500",
          }}
        >
          Find Clinic ▼
        </p>
      </div>
    </div>
  </section>

  {/* Marquee Bar */}
  <div
  style={{
    overflow: "hidden",
    background: "#e4f5d9",
    borderTop: "2px solid #8bc34a",
    borderBottom: "2px solid #8bc34a",
    whiteSpace: "nowrap",
    padding: "12px 0",
  }}
>
  <div
    style={{
      display: "inline-block",
      animation: "scroll 20s linear infinite",
    }}
  >
    Our inaugural launch benefit &nbsp;&nbsp;&nbsp;
    <strong>Free teeth scan</strong> worth ₹500 &nbsp;&nbsp;&nbsp;
    <strong>Free orthodontic consultation</strong> worth ₹1500
    &nbsp;&nbsp;&nbsp;
    Our inaugural launch benefit &nbsp;&nbsp;&nbsp;
    <strong>Free teeth scan</strong> worth ₹500
  </div>
</div>

  {/* Dream Smile Section */}
  <section
    style={{
      background: "#eef5fa",
      padding: "80px 160px",
      display: "flex",
      justifyContent: "space-between",
     
    }}
  >
    <div style={{ maxWidth: "500px" }}>
      <h2 className='heading'
        style={{
         
          lineHeight: "1.1",
          color: "#222",
         
        }}
      >
        Dream smiles
        <br />
        achieved secretly
      </h2>

      <p
        style={{
          color: "#1a1818",
          lineHeight: "1.1",
          marginBottom: "20px",
        }}
      >
        Experience the superior quality of our Whistle Aligners crafted
        with 3-layer PU material. With 450+ clinics nationwide, enjoy
        comfortable treatment by expert orthodontists at House of Clove.
      </p>

      <p
        style={{
          color: "#1a1818",
        }}
      >
        The pricing is different for every case. Cases with higher
        complexity requiring more aligners and additional time and effort
        from our dentists.
      </p>
    </div>

    {/* Product Card */}
    <div
      style={{
        background: "#fff",
        borderRadius: "16px",
        padding: "16px",
        width: "450px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        <div>
          <h2
            style={{
              marginBottom: "15px",
              color: "#333",
            }}
          >
            Whistle Aligners
          </h2>

          <p
            style={{
              textDecoration: "line-through",
              color: "#999",
              marginBottom: "5px",
            }}
          >
            ₹84,000
          </p>

          <p>
            starting at{" "}
            <span
              style={{
                color: "#9c74e6",
                fontSize: "28px",
                fontWeight: "700",
              }}
            >
              ₹47,999
            </span>
          </p>

          <small style={{ color: "#888" }}>
            inc. of all taxes
          </small>
        </div>

        <img
          src={img3}
          alt="aligners"
          style={{
           height:"170px",
           marginTop:"0px",
          }}
        />
      </div>

      <div style={{ marginTop: "20px" }}>
        <p style={{ color: "#555", marginBottom: "10px" }}>
          ✅ Offer valid for a limited time
        </p>

        <p style={{ color: "#555" }}>
          ✅ Easy financing options
        </p>
      </div>

      <div
        style={{
          marginTop: "20px",
          textAlign: "right",
          color: "#9c74e6",
          fontWeight: "600",
          cursor: "pointer",
        }}
      >
        Learn more →
      </div>
    </div>
  </section>
</>
  )
}
export default Book;
