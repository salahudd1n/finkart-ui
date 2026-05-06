"use client";

const steps = [
  {
    number: "01",
    title: "Tell us your goal",
    description:
      "Choose what you're saving for — education, marriage, retirement, or anything else.",
    icon: <img src="/icons/ic_power.svg" alt="" width={24} height={24} style={{ display: "block" }} />,
  },
  {
    number: "02",
    title: "Get your best match",
    description:
      "Our algorithm analyzes 170+ products from trusted banks to find the perfect fit for you.",
    icon: <img src="/icons/ic_star.svg" alt="" width={24} height={24} style={{ display: "block" }} />,
  },
  {
    number: "03",
    title: "Apply or compare",
    description:
      "Apply directly through FinKart or compare products side-by-side before deciding.",
    icon: <img src="/icons/ic_compare.svg" alt="" width={24} height={24} style={{ display: "block" }} />,
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      style={{
        background: "linear-gradient(180deg, #F8FAFC 0%, #E9FBEA 100%)",
        padding: "100px 24px",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <span
            style={{
              display: "inline-block",
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#00B30F",
              marginBottom: "12px",
            }}
          >
            HOW IT WORKS
          </span>
          <h2
            style={{
              fontSize: "clamp(28px, 4vw, 44px)",
              fontWeight: 800,
              color: "#0F172A",
              letterSpacing: "-0.03em",
              lineHeight: 1.15,
              margin: "0 0 16px 0",
            }}
          >
            Get one clear recommendation
            <br />
            in 3 steps.
          </h2>
          <p
            style={{
              fontSize: "16px",
              color: "#64748B",
              maxWidth: "440px",
              margin: "0 auto",
              lineHeight: 1.7,
            }}
          >
            No confusion. No endless scrolling. Just the right product
            for your specific financial goal.
          </p>
        </div>

        {/* Steps */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "0",
            position: "relative",
          }}
          className="steps-grid"
        >
          {/* Connector line */}
          <div
            style={{
              position: "absolute",
              top: "40px",
              left: "calc(16.66% + 24px)",
              right: "calc(16.66% + 24px)",
              height: "2px",
              background: "linear-gradient(90deg, #00B30F, #00473C, #00B30F)",
              zIndex: 0,
              borderRadius: "2px",
            }}
            className="connector-line"
          />

          {steps.map((step, index) => (
            <div
              key={step.number}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                padding: "0 32px",
                position: "relative",
                zIndex: 1,
              }}
            >
              {/* Step circle */}
              <div
                style={{
                  width: "80px",
                  height: "80px",
                  borderRadius: "50%",
                  background: "#FFFFFF",
                  border: "2px solid #E2E8F0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "28px",
                  color: "#00B30F",
                  boxShadow: "0 4px 16px rgba(15,23,42,0.08)",
                  flexShrink: 0,
                }}
              >
                {step.icon}
              </div>

              {/* Step number badge */}
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  marginBottom: "12px",
                }}
              >
                <span
                  style={{
                    fontSize: "11px",
                    fontWeight: 700,
                    color: index === 1 ? "#00B30F" : "#94A3B8",
                    letterSpacing: "0.08em",
                  }}
                >
                  STEP {step.number}
                </span>
              </div>

              <h3
                style={{
                  fontSize: "20px",
                  fontWeight: 700,
                  color: "#0F172A",
                  margin: "0 0 12px 0",
                  letterSpacing: "-0.01em",
                }}
              >
                {step.title}
              </h3>
              <p
                style={{
                  fontSize: "15px",
                  color: "#64748B",
                  lineHeight: 1.7,
                  margin: 0,
                  maxWidth: "240px",
                }}
              >
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{ textAlign: "center", marginTop: "60px" }}>
          <button
            className="btn-gradient"
            style={{
              padding: "16px 40px",
              borderRadius: "12px",
              fontSize: "16px",
              fontWeight: 700,
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            Start Free Assessment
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
              marginTop: "12px",
              fontSize: "13px",
              color: "#94A3B8",
            }}
          >
            Takes less than 2 minutes. No sign-up required.
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .steps-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
          .connector-line {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
}
