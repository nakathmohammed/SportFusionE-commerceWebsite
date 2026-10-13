import SportFusionLogo from "./SportFusionLogo";

type Page = "home" | "men" | "women" | "kids" | "sports" | "brands" | "sale" | "listing" | "detail" | "about" | "contact" | "faq" | "shipping" | "returns" | "sizeguide" | "trackorder";

interface Props {
  navigate: (page: Page, opts?: Record<string, unknown>) => void;
}

const socialLinks = [
  { name: "Facebook", url: "https://www.facebook.com/sportfusion", icon: "facebook" },
  { name: "X", url: "https://x.com/sportfusion", icon: "x" },
  { name: "Instagram", url: "https://www.instagram.com/sportfusion", icon: "instagram" },
  { name: "YouTube", url: "https://www.youtube.com/@sportfusion", icon: "youtube" },
] as const;

function SocialIcon({ name }: { name: (typeof socialLinks)[number]["icon"] }) {
  if (name === "facebook") {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8.5V6.8c0-.8.5-1 1-1h2.8V2.1L14.4 2C11 2 9.8 4 9.8 6.4v2.1H7v4.1h2.8V22H14v-9.4h3.4l.5-4.1H14Z" /></svg>;
  }
  if (name === "x") {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.8 2H22l-7 8 8.2 12h-6.4l-5-6.5L6.1 22H2.9l7.4-8.5L2.4 2H9l4.5 6 5.3-6Zm-1.1 17.9h1.8L8 4H6.1l11.6 15.9Z" /></svg>;
  }
  if (name === "instagram") {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M7.2 2h9.6A5.2 5.2 0 0 1 22 7.2v9.6a5.2 5.2 0 0 1-5.2 5.2H7.2A5.2 5.2 0 0 1 2 16.8V7.2A5.2 5.2 0 0 1 7.2 2Zm-.2 2A3 3 0 0 0 4 7v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm10.4 1.5a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" clipRule="evenodd" /></svg>;
  }
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4L15.8 12l-6.2 3.6Z" /></svg>;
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
            gap: 48,
            marginBottom: 48,
          }}
          className="footer-grid"
        >
          {/* Brand */}
          <div>
            <div style={{ marginBottom: 16 }}>
              <SportFusionLogo variant="footer" />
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
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-link"
                  aria-label={`Visit SportFusion on ${social.name}`}
                >
                  <SocialIcon name={social.icon} />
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
                    onClick={() => navigate("listing", { brand })}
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
