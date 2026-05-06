"use client";

import { useState } from "react";

type Category = "all" | "savings" | "investment" | "insurance";

const categories: { key: Category; label: string }[] = [
  { key: "all", label: "All Products" },
  { key: "savings", label: "Savings" },
  { key: "investment", label: "Investment" },
  { key: "insurance", label: "Insurance" },
];

const products = [
  {
    bank: "BRAC Bank",
    bankInitial: "B",
    bankColor: "#E9FBEA",
    bankTextColor: "#00B30F",
    product: "Premium DPS",
    category: "savings" as Category,
    rate: "8.5% p.a.",
    tenure: "3–5 years",
    minDeposit: "৳500/mo",
    tags: ["Tax Benefit", "Flexible Tenure", "Auto Renew"],
    badge: "Best Rate",
    badgeColor: "#00B30F",
    badgeBg: "#E9FBEA",
  },
  {
    bank: "Dutch Bangla",
    bankInitial: "D",
    bankColor: "#F0FDF4",
    bankTextColor: "#10B981",
    product: "Rocket Savings",
    category: "savings" as Category,
    rate: "7.2% p.a.",
    tenure: "1–3 years",
    minDeposit: "৳1,000/mo",
    tags: ["Mobile Banking", "Instant Open", "Zero Fee"],
    badge: "Popular",
    badgeColor: "#10B981",
    badgeBg: "#F0FDF4",
  },
  {
    bank: "City Bank",
    bankInitial: "C",
    bankColor: "#FFFBEB",
    bankTextColor: "#D97706",
    product: "CityGem FDR",
    category: "investment" as Category,
    rate: "9.1% p.a.",
    tenure: "1–2 years",
    minDeposit: "৳50,000",
    tags: ["High Return", "Guaranteed", "Rollover"],
    badge: "Top Pick",
    badgeColor: "#D97706",
    badgeBg: "#FFFBEB",
  },
  {
    bank: "Eastern Bank",
    bankInitial: "E",
    bankColor: "#FDF2F8",
    bankTextColor: "#DB2777",
    product: "EBL Monthly DPS",
    category: "savings" as Category,
    rate: "7.8% p.a.",
    tenure: "2–5 years",
    minDeposit: "৳500/mo",
    tags: ["Monthly Payout", "Low Entry", "Digital"],
    badge: null,
    badgeColor: "",
    badgeBg: "",
  },
  {
    bank: "IFIC Bank",
    bankInitial: "I",
    bankColor: "#ECFEFF",
    bankTextColor: "#0891B2",
    product: "IFIC Growth Plan",
    category: "investment" as Category,
    rate: "8.8% p.a.",
    tenure: "3 years",
    minDeposit: "৳25,000",
    tags: ["Capital Safe", "Quarterly Return", "Verified"],
    badge: "New",
    badgeColor: "#0891B2",
    badgeBg: "#ECFEFF",
  },
  {
    bank: "Islami Bank",
    bankInitial: "I",
    bankColor: "#E9FBEA",
    bankTextColor: "#00473C",
    product: "Mudaraba Savings",
    category: "savings" as Category,
    rate: "7.5% p.a.",
    tenure: "1–5 years",
    minDeposit: "৳200/mo",
    tags: ["Shariah Compliant", "Profit Sharing", "No Interest"],
    badge: "Halal",
    badgeColor: "#00473C",
    badgeBg: "#E9FBEA",
  },
];

export default function PopularProducts() {
  const [active, setActive] = useState<Category>("all");

  const filtered =
    active === "all" ? products : products.filter((p) => p.category === active);

  return (
    <section
      id="products"
      style={{
        backgroundColor: "#F8FAFC",
        padding: "100px 24px",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginBottom: "40px",
            flexWrap: "wrap",
            gap: "20px",
          }}
        >
          <div>
            <span
              style={{
                display: "block",
                fontSize: "12px",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#00B30F",
                marginBottom: "8px",
              }}
            >
              TOP PICKS
            </span>
            <h2
              style={{
                fontSize: "clamp(26px, 3.5vw, 40px)",
                fontWeight: 800,
                color: "#0F172A",
                letterSpacing: "-0.03em",
                lineHeight: 1.15,
                margin: 0,
              }}
            >
              Most Popular This Month
            </h2>
            <p
              style={{
                fontSize: "15px",
                color: "#64748B",
                marginTop: "8px",
              }}
            >
              Products chosen by 250k+ FinKart users based on returns and trust.
            </p>
          </div>

          {/* Category tabs */}
          <div
            style={{
              display: "flex",
              backgroundColor: "#FFFFFF",
              border: "1px solid #E2E8F0",
              borderRadius: "12px",
              padding: "4px",
              gap: "2px",
              flexWrap: "wrap",
            }}
          >
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActive(cat.key)}
                style={{
                  padding: "8px 16px",
                  borderRadius: "9px",
                  fontSize: "13px",
                  fontWeight: 600,
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.15s ease",
                  backgroundColor: active === cat.key ? "#00B30F" : "transparent",
                  color: active === cat.key ? "#FFFFFF" : "#64748B",
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Products grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "20px",
          }}
          className="products-grid"
        >
          {filtered.map((product) => (
            <div
              key={`${product.bank}-${product.product}`}
              className="card-hover"
              style={{
                backgroundColor: "#FFFFFF",
                border: "1.5px solid #E2E8F0",
                borderRadius: "16px",
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                gap: "18px",
                cursor: "pointer",
              }}
            >
              {/* Card header */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div>
                    <p
                      style={{
                        fontSize: "12px",
                        color: "#94A3B8",
                        margin: "0 0 2px",
                        fontWeight: 500,
                      }}
                    >
                      {product.bank}
                    </p>
                    <p
                      style={{
                        fontSize: "15px",
                        fontWeight: 700,
                        color: "#0F172A",
                        margin: 0,
                        letterSpacing: "-0.01em",
                      }}
                    >
                      {product.product}
                    </p>
                  </div>
                </div>
                {product.badge && (
                  <span
                    style={{
                      fontSize: "11px",
                      fontWeight: 700,
                      color: product.badgeColor,
                      backgroundColor: product.badgeBg,
                      padding: "3px 10px",
                      borderRadius: "20px",
                      border: `1px solid ${product.badgeColor}30`,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {product.badge}
                  </span>
                )}
              </div>

              {/* Tags */}
              <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                {product.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      fontSize: "11px",
                      fontWeight: 600,
                      color: "#64748B",
                      backgroundColor: "#F1F5F9",
                      padding: "4px 10px",
                      borderRadius: "20px",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* CTA */}
              <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "auto" }}>
                <button
                  style={{
                    width: "100%",
                    padding: "11px",
                    borderRadius: "10px",
                    fontSize: "13px",
                    fontWeight: 700,
                    cursor: "pointer",
                    backgroundColor: "#00473C",
                    color: "#FFFFFF",
                    border: "none",
                    transition: "all 0.15s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "#003B32";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "#00473C";
                  }}
                >
                  Apply Now
                </button>
                <button
                  style={{
                    width: "100%",
                    padding: "8px 0",
                    borderRadius: "10px",
                    fontSize: "13px",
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
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* See all */}
        <div style={{ textAlign: "center", marginTop: "48px" }}>
          <button
            style={{
              padding: "13px 32px",
              borderRadius: "12px",
              fontSize: "14px",
              fontWeight: 600,
              cursor: "pointer",
              border: "1.5px solid #BFF0C3",
              backgroundColor: "#FFFFFF",
              color: "#00B30F",
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              transition: "all 0.15s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#E9FBEA";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "#FFFFFF";
            }}
          >
            View All Products
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path
                d="M3 7H11M8 4L11 7L8 10"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .products-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 560px) {
          .products-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
