"use client";

const features = [
  {
    icon: <img src="/icons/ic_star.svg" alt="" width={20} height={20} style={{ display: "block" }} />,
    title: "Smart Recommendations",
    description:
      "Our AI engine matches your profile with the right product — not the most expensive one.",
  },
  {
    icon: <img src="/icons/ic_sheild.svg" alt="" width={20} height={20} style={{ display: "block" }} />,
    title: "Bank-Level Security",
    description:
      "256-bit encryption and partner-verified data ensure your information is always safe.",
  },
  {
    icon: <img src="/icons/ic_bank.svg" alt="" width={20} height={20} style={{ display: "block" }} />,
    title: "170+ Verified Products",
    description:
      "Every product listed is from a Bangladesh Bank licensed institution — no middlemen.",
  },
  {
    icon: <img src="/icons/ic_compare.svg" alt="" width={20} height={20} style={{ display: "block" }} />,
    title: "Side-by-Side Comparison",
    description:
      "Compare up to 4 products at once — rates, terms, fees, and eligibility at a glance.",
  },
];

export default function FeatureSection() {
  return (
    <section
      id="about"
      style={{
        backgroundColor: "#FFFFFF",
        padding: "100px 24px",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "80px",
          alignItems: "center",
        }}
        className="feature-grid"
      >
        {/* Left: Visual */}
        <div style={{ position: "relative" }}>
          {/* Main dashboard visual */}
          <div
            style={{
              backgroundColor: "#00473C",
              borderRadius: "20px",
              padding: "28px",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Dark bg glow */}
            <div
              style={{
                position: "absolute",
                width: "300px",
                height: "300px",
                borderRadius: "50%",
                background:
                  "radial-gradient(circle, rgba(0,179,15,0.20) 0%, transparent 70%)",
                top: "-100px",
                right: "-100px",
                pointerEvents: "none",
              }}
            />

            {/* Header */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "24px",
              }}
            >
              <div>
                <p
                  style={{
                    fontSize: "11px",
                    color: "rgba(248,250,252,0.70)",
                    margin: "0 0 4px",
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                  }}
                >
                  COMPARISON REPORT
                </p>
                <p style={{ fontSize: "18px", fontWeight: 700, color: "#F8FAFC", margin: 0, letterSpacing: "-0.01em" }}>
                  Top Savings Accounts
                </p>
              </div>
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 600,
                  color: "#10B981",
                  backgroundColor: "rgba(16,185,129,0.12)",
                  padding: "4px 10px",
                  borderRadius: "20px",
                  border: "1px solid rgba(16,185,129,0.20)",
                }}
              >
                LIVE DATA
              </span>
            </div>

            {/* Comparison rows */}
            {[
              { bank: "BRAC Bank", product: "Premium DPS", rate: "8.5%", match: 96, highlight: true },
              { bank: "Dutch Bangla", product: "Smart Savings", rate: "7.2%", match: 89, highlight: false },
              { bank: "City Bank", product: "Growth FDR", rate: "9.1%", match: 84, highlight: false },
              { bank: "IFIC Bank", product: "Monthly DPS", rate: "7.8%", match: 78, highlight: false },
            ].map((item) => (
              <div
                key={item.bank}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "12px 14px",
                  borderRadius: "10px",
                  marginBottom: "8px",
                  backgroundColor: item.highlight
                    ? "rgba(0,179,15,0.12)"
                    : "rgba(255,255,255,0.04)",
                  border: item.highlight
                    ? "1px solid rgba(0,179,15,0.25)"
                    : "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div
                    style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "8px",
                      backgroundColor: item.highlight ? "rgba(0,179,15,0.22)" : "rgba(255,255,255,0.08)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "12px",
                      fontWeight: 700,
                      color: item.highlight ? "#BFF0C3" : "rgba(248,250,252,0.70)",
                    }}
                  >
                    {item.bank.charAt(0)}
                  </div>
                  <div>
                    <p style={{ fontSize: "13px", fontWeight: 600, color: "#F1F5F9", margin: 0 }}>
                      {item.product}
                    </p>
                    <p style={{ fontSize: "11px", color: "rgba(248,250,252,0.55)", margin: 0 }}>{item.bank}</p>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                  <span
                    style={{
                      fontSize: "15px",
                      fontWeight: 800,
                      color: item.highlight ? "#BFF0C3" : "rgba(248,250,252,0.75)",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {item.rate}
                  </span>
                  <div style={{ textAlign: "right" }}>
                    <p style={{ fontSize: "11px", color: "rgba(248,250,252,0.55)", margin: "0 0 4px" }}>Match</p>
                    <div
                      style={{
                        width: "48px",
                        height: "4px",
                        borderRadius: "2px",
                        backgroundColor: "rgba(255,255,255,0.08)",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          width: `${item.match}%`,
                          height: "100%",
                          borderRadius: "2px",
                          background: item.highlight
                            ? "linear-gradient(90deg, #00B30F, #00473C)"
                            : "#334155",
                        }}
                      />
                    </div>
                    <p
                      style={{
                        fontSize: "11px",
                        fontWeight: 600,
                        color: item.highlight ? "#BFF0C3" : "rgba(248,250,252,0.65)",
                        margin: "2px 0 0",
                        textAlign: "right",
                      }}
                    >
                      {item.match}%
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Floating badge */}
          <div
            style={{
              position: "absolute",
              bottom: "-16px",
              right: "30px",
              backgroundColor: "#FFFFFF",
              borderRadius: "12px",
              padding: "12px 18px",
              border: "1px solid #E2E8F0",
              boxShadow: "0 4px 20px rgba(15,23,42,0.10)",
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <div
              style={{
                width: "34px",
                height: "34px",
                borderRadius: "8px",
                background: "linear-gradient(135deg, #10B981, #06B6D4)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8L6.5 11.5L13 5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div>
              <p style={{ fontSize: "11px", color: "#64748B", margin: 0, fontWeight: 500 }}>
                You&apos;re saving
              </p>
              <p
                style={{
                  fontSize: "15px",
                  fontWeight: 800,
                  color: "#0F172A",
                  margin: 0,
                  letterSpacing: "-0.01em",
                }}
              >
                ৳12,400 more/yr
              </p>
            </div>
          </div>
        </div>

        {/* Right: Text content */}
        <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
          <div>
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
              WHY FINKART
            </span>
            <h2
              style={{
                fontSize: "clamp(26px, 3.5vw, 40px)",
                fontWeight: 800,
                color: "#0F172A",
                letterSpacing: "-0.03em",
                lineHeight: 1.2,
                margin: "0 0 16px 0",
              }}
            >
              Make smarter financial
              <br />
              decisions — faster.
            </h2>
            <p
              style={{
                fontSize: "16px",
                color: "#64748B",
                lineHeight: 1.7,
                margin: 0,
              }}
            >
              FinKart gives you a clear view across all major banks so you can
              stop guessing and start growing your money with confidence.
            </p>
          </div>

          {/* Feature list */}
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            {features.map((feature) => (
              <div key={feature.title} style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "10px",
                    backgroundColor: "#E9FBEA",
                    color: "#00B30F",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {feature.icon}
                </div>
                <div>
                  <h4
                    style={{
                      fontSize: "15px",
                      fontWeight: 700,
                      color: "#0F172A",
                      margin: "0 0 4px 0",
                    }}
                  >
                    {feature.title}
                  </h4>
                  <p
                    style={{
                      fontSize: "14px",
                      color: "#64748B",
                      lineHeight: 1.6,
                      margin: 0,
                    }}
                  >
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <button
            className="btn-gradient"
            style={{
              padding: "14px 28px",
              borderRadius: "12px",
              fontSize: "15px",
              fontWeight: 700,
              cursor: "pointer",
              width: "fit-content",
            }}
          >
            See All Features
          </button>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .feature-grid {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
        }
      `}</style>
    </section>
  );
}
