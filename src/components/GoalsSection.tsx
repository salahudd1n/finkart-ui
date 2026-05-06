"use client";

const goals = [
  {
    icon: <img src="/icons/ic_education.svg" alt="" width={24} height={24} style={{ display: "block" }} />,
    title: "Education",
    description: "Plan your children's higher education with consistent monthly savings.",
    accent: "#00B30F",
    bg: "#E9FBEA",
  },
  {
    icon: <img src="/icons/ic_marriage.svg" alt="" width={24} height={24} style={{ display: "block" }} />,
    title: "Marriage Fund",
    description: "Start saving early for your dream wedding without financial stress.",
    accent: "#EC4899",
    bg: "#FDF2F8",
  },
  {
    icon: <img src="/icons/ic_hajj.svg" alt="" width={24} height={24} style={{ display: "block" }} />,
    title: "Hajj & Umrah",
    description: "Build your sacred journey fund with Shariah-compliant savings plans.",
    accent: "#10B981",
    bg: "#F0FDF4",
  },
  {
    icon: <img src="/icons/ic_house.svg" alt="" width={24} height={24} style={{ display: "block" }} />,
    title: "House",
    description: "Save toward your down payment and own your dream home sooner.",
    accent: "#F59E0B",
    bg: "#FFFBEB",
  },
  {
    icon: <img src="/icons/ic_old_age.svg" alt="" width={24} height={24} style={{ display: "block" }} />,
    title: "Old Age Savings",
    description: "Secure your retirement years with long-term growth-oriented plans.",
    accent: "#00473C",
    bg: "#E9FBEA",
  },
  {
    icon: <img src="/icons/ic_emergency_fund.svg" alt="" width={24} height={24} style={{ display: "block" }} />,
    title: "Emergency Fund",
    description: "Build a financial safety net for unexpected life events and expenses.",
    accent: "#06B6D4",
    bg: "#ECFEFF",
  },
];

export default function GoalsSection() {
  return (
    <section
      id="compare"
      style={{
        backgroundColor: "#FFFFFF",
        padding: "100px 24px",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "60px",
          }}
        >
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
            GOAL-BASED PLANNING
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
            What are you planning for?
          </h2>
          <p
            style={{
              fontSize: "16px",
              color: "#64748B",
              maxWidth: "480px",
              margin: "0 auto",
              lineHeight: 1.7,
            }}
          >
            Choose your financial goal and we&apos;ll recommend the perfect products
            tailored just for you.
          </p>
        </div>

        {/* Goals Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "20px",
          }}
          className="goals-grid"
        >
          {goals.map((goal) => (
            <div
              key={goal.title}
              className="card-hover"
              style={{
                backgroundColor: "#FFFFFF",
                border: "1.5px solid #E2E8F0",
                borderRadius: "16px",
                padding: "28px",
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = goal.accent + "50";
                (e.currentTarget as HTMLElement).style.backgroundColor = "#FAFAFA";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "#E2E8F0";
                (e.currentTarget as HTMLElement).style.backgroundColor = "#FFFFFF";
              }}
            >
              {/* Icon */}
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "12px",
                  backgroundColor: goal.bg,
                  color: goal.accent,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {goal.icon}
              </div>

              {/* Content */}
              <div style={{ flex: 1 }}>
                <h3
                  style={{
                    fontSize: "17px",
                    fontWeight: 700,
                    color: "#0F172A",
                    margin: "0 0 8px 0",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {goal.title}
                </h3>
                <p
                  style={{
                    fontSize: "14px",
                    color: "#64748B",
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  {goal.description}
                </p>
              </div>

              {/* CTA */}
              <button
                style={{
                  width: "fit-content",
                  alignSelf: "flex-start",
                  padding: "8px 0",
                  borderRadius: "10px",
                  fontSize: "14px",
                  fontWeight: 600,
                  cursor: "pointer",
                  border: "none",
                  backgroundColor: "transparent",
                  color: "#64748B",
                  transition: "all 0.15s ease",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "#00B30F";
                  e.currentTarget.style.textDecoration = "underline";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "#64748B";
                  e.currentTarget.style.textDecoration = "none";
                }}
              >
                Explore this goal
              </button>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .goals-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 560px) {
          .goals-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
