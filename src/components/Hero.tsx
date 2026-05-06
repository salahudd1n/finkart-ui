"use client";

import { useState } from "react";

const stats = [
  { value: "250k+", label: "Active Users" },
  { value: "170+", label: "Products" },
  { value: "98%", label: "Satisfaction" },
];

export default function Hero() {
  const [activeTab, setActiveTab] = useState<"savings" | "investment">("savings");

  return (
    <section
      className="mesh-bg"
      style={{
        minHeight: "85vh",
        paddingTop: "64px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "72px 24px 56px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "64px",
          alignItems: "center",
        }}
        className="hero-grid"
      >
        {/* Left: Text + CTA */}
        <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
          {/* Heading */}
          <div>
            <h1
              style={{
                fontSize: "clamp(40px, 5vw, 60px)",
                fontWeight: 800,
                lineHeight: 1.1,
                letterSpacing: "-0.03em",
                color: "#00473C",
                margin: 0,
              }}
            >
              Find the right{" "}
              <span className="gradient-text">financial product</span>
              <br />
              for your goal
            </h1>
          </div>

          {/* Subtext */}
          <p
            style={{
              fontSize: "17px",
              fontWeight: 400,
              color: "#64748B",
              lineHeight: 1.7,
              maxWidth: "480px",
              margin: 0,
            }}
          >
            Answer a few simple questions and get matched with the best financial
            products from trusted banks across Bangladesh.
          </p>

          {/* CTA Buttons */}
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <button
              className="btn-gradient"
              style={{
                padding: "14px 28px",
                borderRadius: "12px",
                fontSize: "15px",
                fontWeight: 700,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M8 1L15 8L8 15M1 8H15"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Find My Match
            </button>
            <button
              style={{
                padding: "14px 28px",
                borderRadius: "12px",
                fontSize: "15px",
                fontWeight: 600,
                cursor: "pointer",
                background: "#FFFFFF",
                border: "1.5px solid #BFF0C3",
                color: "#00473C",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                transition: "all 0.15s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#00B30F";
                e.currentTarget.style.color = "#00B30F";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "#BFF0C3";
                e.currentTarget.style.color = "#00473C";
              }}
            >
              Grow Your Fund
            </button>
          </div>

          {/* Stats */}
          <div
            style={{
              display: "flex",
              gap: "32px",
              paddingTop: "8px",
              borderTop: "1px solid #E2E8F0",
            }}
          >
            {stats.map((stat) => (
              <div key={stat.label} style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                <span
                  style={{
                    fontSize: "22px",
                    fontWeight: 800,
                    color: "#00473C",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {stat.value}
                </span>
                <span style={{ fontSize: "13px", color: "#64748B", fontWeight: 500 }}>
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Dashboard Mockup */}
        <div
          style={{
            position: "relative",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {/* Glow background */}
          <div
            style={{
              position: "absolute",
              width: "400px",
              height: "400px",
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(99,102,241,0.12) 0%, rgba(139,92,246,0.06) 50%, transparent 80%)",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              zIndex: 0,
            }}
          />

          {/* Main dashboard card */}
          <div
            style={{
              position: "relative",
              zIndex: 1,
              width: "100%",
              maxWidth: "440px",
              backgroundColor: "#FFFFFF",
              borderRadius: "20px",
              border: "1px solid #E2E8F0",
              padding: "24px",
              boxShadow: "0 20px 60px rgba(15, 23, 42, 0.08)",
            }}
          >
            {/* Card header */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "20px",
              }}
            >
              <div>
                <p style={{ fontSize: "12px", color: "#94A3B8", fontWeight: 500, marginBottom: "4px" }}>
                  PORTFOLIO VALUE
                </p>
                <p
                  style={{
                    fontSize: "28px",
                    fontWeight: 800,
                      color: "#00473C",
                    letterSpacing: "-0.02em",
                  }}
                >
                  ৳3,42,800
                </p>
                <p style={{ fontSize: "13px", color: "#10B981", fontWeight: 600, marginTop: "2px" }}>
                  +12.4% this year
                </p>
              </div>
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "12px",
                  background: "linear-gradient(135deg, #00B30F, #00473C)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                  <path
                    d="M3 17L8 11L12 14L19 6"
                    stroke="white"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>

            {/* Tab switcher */}
            <div
              style={{
                display: "flex",
                backgroundColor: "#F1F5F9",
                borderRadius: "10px",
                padding: "4px",
                marginBottom: "20px",
              }}
            >
              {(["savings", "investment"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  style={{
                    flex: 1,
                    padding: "8px",
                    borderRadius: "7px",
                    fontSize: "13px",
                    fontWeight: 600,
                    border: "none",
                    cursor: "pointer",
                    transition: "all 0.15s ease",
                    backgroundColor: activeTab === tab ? "#FFFFFF" : "transparent",
                    color: activeTab === tab ? "#00473C" : "#64748B",
                    boxShadow: activeTab === tab ? "0 1px 4px rgba(0,0,0,0.08)" : "none",
                  }}
                >
                  {tab === "savings" ? "Savings" : "Investment"}
                </button>
              ))}
            </div>

            {/* Mini bar chart */}
            <div style={{ marginBottom: "20px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-end",
                  gap: "8px",
                  height: "80px",
                }}
              >
                {[45, 62, 38, 78, 55, 90, 68, 82, 70, 95, 60, 88].map((h, i) => (
                  <div
                    key={i}
                    style={{
                      flex: 1,
                      height: `${h}%`,
                      borderRadius: "4px",
                      background:
                        i === 10
                          ? "linear-gradient(180deg, #00B30F, #00473C)"
                          : "#E9FBEA",
                      transition: "all 0.3s ease",
                    }}
                  />
                ))}
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginTop: "8px",
                  fontSize: "11px",
                  color: "#94A3B8",
                }}
              >
                {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((m) => (
                  <span key={m}>{m}</span>
                ))}
              </div>
            </div>

            {/* Products list */}
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {[
                { bank: "BRAC Bank", product: "Premium DPS", rate: "8.5%", color: "#E9FBEA", textColor: "#00B30F" },
                { bank: "Dutch Bangla", product: "Smart Savings", rate: "7.2%", color: "#F0FDF4", textColor: "#10B981" },
                { bank: "City Bank", product: "Growth FDR", rate: "9.1%", color: "#FEF3C7", textColor: "#D97706" },
              ].map((item) => (
                <div
                  key={item.bank}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "10px 12px",
                    borderRadius: "10px",
                    backgroundColor: "#F8FAFC",
                    border: "1px solid #F1F5F9",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <div
                      style={{
                        width: "32px",
                        height: "32px",
                        borderRadius: "8px",
                        backgroundColor: item.color,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "11px",
                        fontWeight: 700,
                        color: item.textColor,
                      }}
                    >
                      {item.bank.charAt(0)}
                    </div>
                    <div>
                      <p style={{ fontSize: "13px", fontWeight: 600, color: "#0F172A", margin: 0 }}>
                        {item.product}
                      </p>
                      <p style={{ fontSize: "11px", color: "#94A3B8", margin: 0 }}>{item.bank}</p>
                    </div>
                  </div>
                  <span
                    style={{
                      fontSize: "13px",
                      fontWeight: 700,
                      color: item.textColor,
                      backgroundColor: item.color,
                      padding: "3px 8px",
                      borderRadius: "6px",
                    }}
                  >
                    {item.rate}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Floating card: Match score */}
          <div
            style={{
              position: "absolute",
              bottom: "-20px",
              left: "-30px",
              backgroundColor: "#FFFFFF",
              borderRadius: "14px",
              padding: "14px 18px",
              border: "1px solid #E2E8F0",
              boxShadow: "0 8px 30px rgba(15,23,42,0.10)",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              zIndex: 2,
            }}
            className="floating-card"
          >
            <div
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "10px",
                background: "linear-gradient(135deg, #00B30F, #00473C)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path
                  d="M9 1L11.5 6.5L17 7.3L13 11.2L14 17L9 14.3L4 17L5 11.2L1 7.3L6.5 6.5L9 1Z"
                  fill="white"
                />
              </svg>
            </div>
            <div>
              <p style={{ fontSize: "12px", color: "#64748B", margin: 0, fontWeight: 500 }}>
                Match Score
              </p>
              <p
                style={{
                  fontSize: "16px",
                  fontWeight: 800,
                  color: "#00473C",
                  margin: 0,
                  letterSpacing: "-0.01em",
                }}
              >
                96% matched
              </p>
            </div>
          </div>

          {/* Floating card: Recommendation */}
          <div
            style={{
              position: "absolute",
              top: "20px",
              right: "-20px",
              backgroundColor: "#FFFFFF",
              borderRadius: "14px",
              padding: "12px 16px",
              border: "1px solid #E2E8F0",
              boxShadow: "0 8px 30px rgba(15,23,42,0.10)",
              zIndex: 2,
              minWidth: "160px",
            }}
            className="floating-card"
          >
            <p style={{ fontSize: "11px", color: "#94A3B8", margin: "0 0 4px 0", fontWeight: 500 }}>
              AI RECOMMENDATION
            </p>
            <p
              style={{
                fontSize: "13px",
                fontWeight: 700,
                  color: "#00473C",
                margin: "0 0 8px 0",
              }}
            >
              Start with DPS ✓
            </p>
            <div
              style={{
                display: "flex",
                gap: "4px",
                alignItems: "center",
              }}
            >
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    height: "4px",
                    borderRadius: "2px",
                    backgroundColor: i <= 4 ? "#00B30F" : "#E2E8F0",
                  }}
                />
              ))}
              <span style={{ fontSize: "11px", color: "#00B30F", fontWeight: 600, marginLeft: "4px" }}>
                4/5
              </span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
            padding: 60px 20px 40px !important;
          }
          .floating-card {
            display: none !important;
          }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </section>
  );
}
