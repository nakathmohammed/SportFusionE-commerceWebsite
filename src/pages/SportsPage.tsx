import { sportCategories } from "../data/products"

type Page = "home" | "men" | "women" | "kids" | "sports" | "brands" | "sale" | "listing" | "detail"

interface Props {
  navigate: (page: Page, opts?: Record<string, unknown>) => void
}

const sportDetails: Record<string, { desc: string bg: string }> = {
  running: {
    desc: "Hit the pavement with top running shoes and performance gear from Nike, Adidas and Puma.",
    bg: "linear-gradient(135deg, #0a1a00 0%, #000 100%)",
  },
  basketball: {
    desc: "Dominate the court with premium basketball kicks and performance apparel from the world's best brands.",
    bg: "linear-gradient(135deg, #000a1a 0%, #000 100%)",
  },
  golf: {
    desc: "Elevate your round with tour-grade footwear, performance polos and accessories for the course.",
    bg: "linear-gradient(135deg, #0a1400 0%, #000 100%)",
  },
  tennis: {
    desc: "Serve and volley in court-engineered shoes and apparel built for agility on any surface.",
    bg: "linear-gradient(135deg, #1a0a00 0%, #000 100%)",
  },
  baseball: {
    desc: "Step up to the plate in pro-grade cleats and performance gear for every position on the diamond.",
    bg: "linear-gradient(135deg, #1a0003 0%, #000 100%)",
  },
}

export default function SportsPage({ navigate }: Props) {
  return (
    <div className="animate-page-in" style={{ background: "#000" }}>
      {/* Hero */}
      <div
        style={{
          position: "relative",
          padding: "80px 24px 60px",
          background: "linear-gradient(180deg, #0d1a0d 0%, #000 100%)",
          textAlign: "center",
          borderBottom: "1px solid rgba(53,148,61,0.15)",
        }}
      >
        <span
          style={{
            fontFamily: "'Kantumruy Pro', sans-serif",
            fontSize: "0.72rem",
            letterSpacing: "0.3em",
            color: "#7CFC89",
            textTransform: "uppercase",
            display: "block",
            marginBottom: 12,
          }}
        >
          Find Your Game
        </span>
        <h1
          style={{
            fontFamily: "'Anton', sans-serif",
            fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
            color: "#fff",
            letterSpacing: "0.04em",
            marginBottom: 16,
          }}
        >
          SHOP BY SPORT
        </h1>
        <p
          style={{
            fontFamily: "'Crimson Text', serif",
            fontSize: "1.15rem",
            fontStyle: "italic",
            color: "rgba(255,255,255,0.65)",
            maxWidth: 500,
            margin: "0 auto",
          }}
        >
          From the track to the court — gear built for every game, every
          athlete.
        </p>
      </div>

      {/* Sport grid */}
      <section
        className="sf-page-section"
        style={{ padding: "48px 24px 80px" }}
      >
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <div
            className="sf-sports-page-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: 20,
            }}
          >
            {sportCategories.map((sport) => {
              const detail = sportDetails[sport.id]
              return (
                <button
                  key={sport.id}
                  onClick={() => navigate("listing", { sport: sport.name })}
                  style={{
                    position: "relative",
                    borderRadius: 12,
                    overflow: "hidden",
                    border: "1px solid rgba(53,148,61,0.15)",
                    background: detail?.bg || "#0a0a0a",
                    cursor: "pointer",
                    textAlign: "left",
                    transition: "all 0.3s ease",
                    display: "block",
                    width: "100%",
                  }}
                  onMouseEnter={(e) => {
                    ;(e.currentTarget as HTMLElement).style.transform =
                      "translateY(-4px)"
                    ;(e.currentTarget as HTMLElement).style.boxShadow =
                      "0 16px 48px rgba(53,148,61,0.25)"
                    ;(e.currentTarget as HTMLElement).style.borderColor =
                      "#35943D"
                  }}
                  onMouseLeave={(e) => {
                    ;(e.currentTarget as HTMLElement).style.transform = "none"
                    ;(e.currentTarget as HTMLElement).style.boxShadow = "none"
                    ;(e.currentTarget as HTMLElement).style.borderColor =
                      "rgba(53,148,61,0.15)"
                  }}
                >
                  <div
                    style={{
                      position: "relative",
                      aspectRatio: "16/9",
                      overflow: "hidden",
                    }}
                  >
                    <img
                      src={sport.image}
                      alt={sport.name}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        transition: "transform 0.4s ease",
                      }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        background:
                          "linear-gradient(180deg, transparent 20%, rgba(0,0,0,0.65) 100%)",
                      }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        top: 12,
                        right: 12,
                        fontSize: "2rem",
                      }}
                    >
                      {sport.icon}
                    </div>
                  </div>
                  <div style={{ padding: "20px" }}>
                    <h3
                      style={{
                        fontFamily: "'Anton', sans-serif",
                        fontSize: "1.4rem",
                        color: "#fff",
                        letterSpacing: "0.06em",
                        marginBottom: 6,
                      }}
                    >
                      {sport.name.toUpperCase()}
                    </h3>
                    <p
                      style={{
                        fontFamily: "'Kantumruy Pro', sans-serif",
                        fontSize: "0.82rem",
                        color: "rgba(255,255,255,0.55)",
                        lineHeight: 1.55,
                        marginBottom: 14,
                      }}
                    >
                      {detail?.desc}
                    </p>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "'Kantumruy Pro', sans-serif",
                          fontSize: "0.75rem",
                          color: "#7CFC89",
                          letterSpacing: "0.08em",
                        }}
                      >
                        {sport.count}+ products →
                      </span>
                      <span
                        style={{
                          fontFamily: "'Kantumruy Pro', sans-serif",
                          fontSize: "0.7rem",
                          color: "rgba(53,148,61,0.7)",
                          background: "rgba(53,148,61,0.1)",
                          border: "1px solid rgba(53,148,61,0.25)",
                          borderRadius: 4,
                          padding: "3px 10px",
                          letterSpacing: "0.06em",
                        }}
                      >
                        SHOP NOW
                      </span>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Brands strip */}
      <div
        style={{
          background:
            "linear-gradient(90deg, #254A2B 0%, #366E3C 50%, #254A2B 100%)",
          padding: "28px 24px",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <p
            style={{
              fontFamily: "'Kantumruy Pro', sans-serif",
              fontSize: "0.72rem",
              letterSpacing: "0.25em",
              color: "rgba(255,255,255,0.65)",
              marginBottom: 12,
            }}
          >
            TOP BRANDS FOR EVERY SPORT
          </p>
          <div
            style={{
              display: "flex",
              gap: 32,
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            {["Nike", "Adidas", "Puma", "Under Armour", "Reebok"].map(
              (name) => (
                <button
                  key={name}
                  onClick={() => navigate("listing", { brand: name })}
                  style={{
                    fontFamily: "'Anton', sans-serif",
                    fontSize: "1.1rem",
                    color: "rgba(255,255,255,0.75)",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    letterSpacing: "0.08em",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    ;(e.currentTarget as HTMLElement).style.color = "#fff"
                  }}
                  onMouseLeave={(e) => {
                    ;(e.currentTarget as HTMLElement).style.color =
                      "rgba(255,255,255,0.75)"
                  }}
                >
                  {name.toUpperCase()}
                </button>
              ),
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
