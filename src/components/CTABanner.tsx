"use client";

export default function CTABanner() {
  return (
    <section style={{ padding: "80px 24px", backgroundColor: "#FFFFFF" }}>
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          borderRadius: "24px",
          background: "linear-gradient(135deg, #00473C 0%, #003B32 100%)",
          padding: "64px 80px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "48px",
          position: "relative",
          overflow: "hidden",
        }}
        className="cta-inner"
      >
        {/* Background glow */}
        <div
          style={{
            position: "absolute",
            width: "500px",
            height: "500px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(0,179,15,0.18) 0%, transparent 70%)",
            top: "-200px",
            right: "-100px",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: "300px",
            height: "300px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(0,71,60,0.18) 0%, transparent 70%)",
            bottom: "-100px",
            left: "200px",
            pointerEvents: "none",
          }}
        />

        {/* Left text */}
        <div style={{ position: "relative", zIndex: 1, maxWidth: "520px" }}>
          <span
            style={{
              display: "inline-block",
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#BFF0C3",
              marginBottom: "16px",
            }}
          >
            GET STARTED TODAY
          </span>
          <h2
            style={{
              fontSize: "clamp(26px, 3.5vw, 42px)",
              fontWeight: 800,
              color: "#F8FAFC",
              letterSpacing: "-0.03em",
              lineHeight: 1.2,
              margin: "0 0 16px 0",
            }}
          >
            Your perfect financial
            <br />
            product is 2 minutes away.
          </h2>
          <p
            style={{
              fontSize: "16px",
              color: "#94A3B8",
              lineHeight: 1.7,
              margin: 0,
            }}
          >
            No paperwork. No branch visits. Just answer a few questions
            and get matched instantly with the best products for your goal.
          </p>
        </div>

        {/* Right CTA */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            display: "flex",
            flexDirection: "column",
            gap: "14px",
            flexShrink: 0,
          }}
        >
          <button
            style={{
              padding: "16px 36px",
              borderRadius: "12px",
              fontSize: "16px",
              fontWeight: 700,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              whiteSpace: "nowrap",
              backgroundColor: "#00B30F",
              color: "#FFFFFF",
              border: "none",
              transition: "all 0.15s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#009A0D";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "#00B30F";
            }}
          >
            Find My Match Now
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M3 8H13M9 4L13 8L9 12"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <p
            style={{
              fontSize: "12px",
              color: "#F8FAFC",
              textAlign: "center",
              margin: 0,
            }}
          >
            Free forever. No credit card required.
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .cta-inner {
            flex-direction: column !important;
            padding: 40px 28px !important;
            text-align: center;
          }
        }
      `}</style>
    </section>
  );
}
