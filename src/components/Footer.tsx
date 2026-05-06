"use client";

const footerLinks = {
  Products: ["Savings", "DPS", "FDR", "Insurance", "Investments"],
  Compare: ["Compare Products", "All Banks", "Calculator", "Eligibility"],
  Company: ["About FinKart", "How It Works", "Partners", "Careers"],
  Legal: ["Privacy Policy", "Terms of Use", "Cookie Policy"],
};

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "#EFEEE7",
        color: "#475569",
        padding: "80px 24px 40px",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Top section */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr",
            gap: "40px",
            marginBottom: "60px",
          }}
          className="footer-grid"
        >
          {/* Brand column */}
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {/* Logo */}
            <a href="/" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" }}>
              <img
                src="/logo_finkart_by_sslcommerz.svg"
                alt="FinKart"
                width={80}
                height={80}
                style={{ display: "block" }}
              />
            </a>

            <p
              style={{
                fontSize: "14px",
                lineHeight: 1.7,
                color: "#475569",
                maxWidth: "320px",
                margin: 0,
              }}
            >
              Find the right financial product for your goal — compare options from trusted institutions and apply in minutes.
            </p>

            {/* Social icons */}
            <div style={{ display: "flex", gap: "10px" }}>
              {[
                { label: "Facebook", d: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" },
                { label: "Twitter", d: "M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" },
                { label: "LinkedIn", d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" },
              ].map((icon) => (
                <a
                  key={icon.label}
                  href="#"
                  aria-label={icon.label}
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "8px",
                    backgroundColor: "rgba(15,23,42,0.04)",
                    border: "1px solid rgba(15,23,42,0.08)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#475569",
                    textDecoration: "none",
                    transition: "all 0.15s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "rgba(0,179,15,0.12)";
                    e.currentTarget.style.color = "#00473C";
                    e.currentTarget.style.borderColor = "rgba(0,71,60,0.25)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "rgba(15,23,42,0.04)";
                    e.currentTarget.style.color = "#475569";
                    e.currentTarget.style.borderColor = "rgba(15,23,42,0.08)";
                  }}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d={icon.d} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4
                style={{
                  fontSize: "12px",
                  fontWeight: 700,
                  color: "#0F172A",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  margin: "0 0 16px 0",
                }}
              >
                {heading}
              </h4>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      style={{
                        fontSize: "14px",
                        color: "#475569",
                        textDecoration: "none",
                        transition: "color 0.15s ease",
                      }}
                      onMouseEnter={(e) => {
                        (e.target as HTMLElement).style.color = "#00473C";
                      }}
                      onMouseLeave={(e) => {
                        (e.target as HTMLElement).style.color = "#475569";
                      }}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div
          style={{
            height: "1px",
            backgroundColor: "rgba(15,23,42,0.10)",
            marginBottom: "32px",
          }}
        />

        {/* Bottom bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          <p style={{ fontSize: "13px", color: "#475569", margin: 0 }}>
            &copy; {new Date().getFullYear()} FinKart. All rights reserved.
          </p>
          <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
            <div
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                backgroundColor: "#00B30F",
              }}
            />
            <span style={{ fontSize: "12px", color: "#475569", fontWeight: 500 }}>
              Support available 24/7
            </span>
          </div>
          <div style={{ display: "flex", gap: "20px" }} />
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 32px !important;
          }
        }
        @media (max-width: 480px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}
