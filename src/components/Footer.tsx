import sfLogo from "@/imports/SPORTFUSION_LOGO2-1.png";

type Page = "home" | "men" | "women" | "kids" | "sports" | "brands" | "sale" | "listing" | "detail" | "about" | "contact" | "faq" | "shipping" | "returns" | "sizeguide" | "trackorder";

interface Props {
  navigate: (page: Page) => void;
}

export default function Footer({ navigate }: Props) {
  return (
    <footer
      style={{
        background: "linear-gradient(180deg, #0a0a0a 0%, #000 100%)",
        borderTop: "1px solid rgba(53,148,61,0.2)",
        padding: "60px 24px 24px",
        marginTop: "auto",
      }}
    >
      <div style={{ maxWidth: 1400, margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr 1fr 1.5fr",
            gap: 48,
            marginBottom: 48,
          }}
          className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-5"
        >
          {/* Brand */}
          <div>
            <div style={{ marginBottom: 16 }}>
              <img
                src={sfLogo}
                alt="SportFusion"
                style={{
                  height: 48,
                  width: "auto",
                  objectFit: "contain",
                  filter: "drop-shadow(0 0 8px rgba(124,252,137,0.2))",
                }}
              />
            </div>
            <p
              style={{
                fontFamily: "'Kantumruy Pro', sans-serif",
                fontSize: "0.85rem",
                color: "rgba(255,255,255,0.5)",
                lineHeight: 1.7,
                marginBottom: 20,
              }}
            >
              Your one-stop destination for top sportswear brands. Discover Nike, Adidas, Puma, Under Armour, Reebok and more — all in one place.
            </p>
            <div style={{ display: "flex", gap: 10 }}>
              {["instagram", "twitter", "facebook", "youtube"].map((social) => (
                <a
                  key={social}
                  href="#"
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    border: "1px solid rgba(53,148,61,0.3)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "rgba(255,255,255,0.5)",
                    fontSize: "0.75rem",
                    textDecoration: "none",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "#35943D";
                    (e.currentTarget as HTMLElement).style.color = "#7CFC89";
                    (e.currentTarget as HTMLElement).style.background = "rgba(53,148,61,0.1)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(53,148,61,0.3)";
                    (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.5)";
                    (e.currentTarget as HTMLElement).style.background = "transparent";
                  }}
                >
                  {social[0].toUpperCase()}
                </a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4
              style={{
                fontFamily: "'Anton', sans-serif",
                fontSize: "0.9rem",
                letterSpacing: "0.12em",
                color: "#7CFC89",
                marginBottom: 16,
              }}
            >
              SHOP
            </h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {(
                [
                  ["Men", "men"],
                  ["Women", "women"],
                  ["Kids", "kids"],
                  ["Sale", "sale"],
                  ["New Arrivals", "listing"],
                ] as [string, Page][]
              ).map(([label, page]) => (
                <li key={label} style={{ marginBottom: 10 }}>
                  <button
                    onClick={() => navigate(page)}
                    style={{
                      background: "none",
                      border: "none",
                      padding: 0,
                      fontFamily: "'Kantumruy Pro', sans-serif",
                      fontSize: "0.85rem",
                      color: "rgba(255,255,255,0.5)",
                      cursor: "pointer",
                      transition: "color 0.15s",
                    }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#7CFC89"; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.5)"; }}
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Brands */}
          <div>
            <h4
              style={{
                fontFamily: "'Anton', sans-serif",
                fontSize: "0.9rem",
                letterSpacing: "0.12em",
                color: "#7CFC89",
                marginBottom: 16,
              }}
            >
              BRANDS
            </h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {["Nike", "Adidas", "Puma", "Under Armour", "Reebok", "New Balance"].map((brand) => (
                <li key={brand} style={{ marginBottom: 10 }}>
                  <button
                    onClick={() => navigate("brands")}
                    style={{
                      background: "none",
                      border: "none",
                      padding: 0,
                      fontFamily: "'Kantumruy Pro', sans-serif",
                      fontSize: "0.85rem",
                      color: "rgba(255,255,255,0.5)",
                      cursor: "pointer",
                      transition: "color 0.15s",
                    }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#7CFC89"; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.5)"; }}
                  >
                    {brand}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4
              style={{
                fontFamily: "'Anton', sans-serif",
                fontSize: "0.9rem",
                letterSpacing: "0.12em",
                color: "#7CFC89",
                marginBottom: 16,
              }}
            >
              SUPPORT
            </h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {(
                [
                  ["About Us", "about"],
                  ["Contact", "contact"],
                  ["FAQ", "faq"],
                  ["Shipping Policy", "shipping"],
                  ["Returns", "returns"],
                  ["Size Guide", "sizeguide"],
                  ["Track Order", "trackorder"],
                ] as [string, Page][]
              ).map(([label, page]) => (
                <li key={label} style={{ marginBottom: 10 }}>
                  <button
                    onClick={() => navigate(page)}
                    style={{
                      background: "none",
                      border: "none",
                      padding: 0,
                      fontFamily: "'Kantumruy Pro', sans-serif",
                      fontSize: "0.85rem",
                      color: "rgba(255,255,255,0.5)",
                      cursor: "pointer",
                      transition: "color 0.15s",
                    }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#7CFC89"; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.5)"; }}
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4
              style={{
                fontFamily: "'Anton', sans-serif",
                fontSize: "0.9rem",
                letterSpacing: "0.12em",
                color: "#7CFC89",
                marginBottom: 8,
              }}
            >
              STAY IN THE GAME
            </h4>
            <p
              style={{
                fontFamily: "'Kantumruy Pro', sans-serif",
                fontSize: "0.82rem",
                color: "rgba(255,255,255,0.45)",
                marginBottom: 14,
                lineHeight: 1.6,
              }}
            >
              Get exclusive deals, new arrivals and sports content straight to your inbox.
            </p>
            <div style={{ display: "flex", gap: 0, marginBottom: 12 }}>
              <input
                type="email"
                placeholder="Your email address"
                style={{
                  flex: 1,
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(53,148,61,0.3)",
                  borderRight: "none",
                  borderRadius: "4px 0 0 4px",
                  padding: "10px 14px",
                  color: "#fff",
                  fontFamily: "'Kantumruy Pro', sans-serif",
                  fontSize: "0.8rem",
                  outline: "none",
                  minWidth: 0,
                }}
              />
              <button
                style={{
                  background: "linear-gradient(135deg, #35943D, #254A2B)",
                  border: "none",
                  borderRadius: "0 4px 4px 0",
                  padding: "10px 14px",
                  color: "#fff",
                  fontFamily: "'Kantumruy Pro', sans-serif",
                  fontWeight: 600,
                  cursor: "pointer",
                  fontSize: "0.8rem",
                  whiteSpace: "nowrap",
                  transition: "all 0.2s",
                }}
              >
                Subscribe
              </button>
            </div>

            {/* Payment icons */}
            <div>
              <p style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.7rem", color: "rgba(255,255,255,0.3)", marginBottom: 8, letterSpacing: "0.08em" }}>
                SECURE PAYMENT
              </p>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {["VISA", "MC", "PAYPAL", "AMEX", "APPLE"].map((p) => (
                  <span
                    key={p}
                    style={{
                      padding: "3px 8px",
                      border: "1px solid rgba(255,255,255,0.12)",
                      borderRadius: 3,
                      fontSize: "0.62rem",
                      color: "rgba(255,255,255,0.4)",
                      fontFamily: "'Anton', sans-serif",
                      letterSpacing: "0.05em",
                    }}
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.06)",
            paddingTop: 20,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <p
            style={{
              fontFamily: "'Kantumruy Pro', sans-serif",
              fontSize: "0.78rem",
              color: "rgba(255,255,255,0.3)",
            }}
          >
            © 2026 SportFusion. All rights reserved.
          </p>
          <div style={{ display: "flex", gap: 20 }}>
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
              <a
                key={item}
                href="#"
                style={{
                  fontFamily: "'Kantumruy Pro', sans-serif",
                  fontSize: "0.78rem",
                  color: "rgba(255,255,255,0.3)",
                  textDecoration: "none",
                  transition: "color 0.15s",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#7CFC89"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.3)"; }}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
