import { brands, products } from "../data/products"
import { Product } from "../data/products"
import ProductCard from "../components/ProductCard"
import nikeLogo from "@/imports/Nike_logo-removebg-preview.png"
import adidasLogo from "@/imports/Addidas_logo-removebg-preview.png"
import pumaLogo from "@/imports/Puma_logo-removebg-preview.png"
import uaLogo from "@/imports/Under_Armour_logo-removebg-preview.png"
import reebokLogo from "@/imports/Rebock_logo-removebg-preview.png"

type Page = "home" | "men" | "women" | "kids" | "sports" | "brands" | "sale" | "listing" | "detail" | "about" | "contact" | "faq" | "shipping" | "returns" | "sizeguide" | "trackorder"

interface Props {
  navigate: (page: Page, opts?: Record<string, unknown>) => void
  onProductClick: (product: Product) => void
}

const brandLogos: Record<string, string | null> = {
  nike: nikeLogo,
  adidas: adidasLogo,
  puma: pumaLogo,
  underarmour: uaLogo,
  reebok: reebokLogo,
  newbalance: null,
}

export default function BrandsPage({ navigate, onProductClick }: Props) {
  return (
    <div className="animate-page-in" style={{ background: "#000" }}>
      {/* Header */}
      <div
        style={{
          padding: "72px 24px 48px",
          background: "linear-gradient(180deg, #0d1a0d 0%, #000 100%)",
          borderBottom: "1px solid rgba(53,148,61,0.15)",
          textAlign: "center",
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
          Our Partners
        </span>
        <h1
          style={{
            fontFamily: "'Anton', sans-serif",
            fontSize: "clamp(2.5rem, 6vw, 4rem)",
            color: "#fff",
            letterSpacing: "0.04em",
            marginBottom: 14,
          }}
        >
          ALL BRANDS
        </h1>
        <p
          style={{
            fontFamily: "'Crimson Text', serif",
            fontStyle: "italic",
            fontSize: "1.15rem",
            color: "rgba(255,255,255,0.6)",
          }}
        >
          The world's top sportswear brands, all in one place.
        </p>
      </div>

      {/* Brand cards */}
      <section className="sf-page-section" style={{ padding: "48px 24px" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <div
            className="sf-brand-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
              gap: 20,
            }}
          >
            {brands.map((brand) => {
              const logoSrc = brandLogos[brand.id]
              const brandProducts = products.filter(
                (p) =>
                  p.brand.toLowerCase().replace(" ", "") === brand.id ||
                  p.brand.toLowerCase() === brand.name.toLowerCase(),
              )

              return (
                <div
                  key={brand.id}
                  style={{
                    borderRadius: 12,
                    overflow: "hidden",
                    border: "1px solid rgba(53,148,61,0.15)",
                    background: "rgba(255,255,255,0.02)",
                    transition: "all 0.3s ease",
                    cursor: "pointer",
                  }}
                  onMouseEnter={(e) => {
                    ;(e.currentTarget as HTMLElement).style.borderColor =
                      "#35943D"
                    ;(e.currentTarget as HTMLElement).style.boxShadow =
                      "0 12px 40px rgba(53,148,61,0.2)"
                    ;(e.currentTarget as HTMLElement).style.transform =
                      "translateY(-4px)"
                  }}
                  onMouseLeave={(e) => {
                    ;(e.currentTarget as HTMLElement).style.borderColor =
                      "rgba(53,148,61,0.15)"
                    ;(e.currentTarget as HTMLElement).style.boxShadow = "none"
                    ;(e.currentTarget as HTMLElement).style.transform = "none"
                  }}
                >
                  {/* Brand hero */}
                  <div
                    style={{
                      position: "relative",
                      aspectRatio: "3/1.4",
                      background: "#0a0a0a",
                      overflow: "hidden",
                    }}
                  >
                    <img
                      src={brand.heroImage}
                      alt={brand.name}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        opacity: 0.5,
                      }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        background:
                          "linear-gradient(135deg, rgba(0,0,0,0.7), rgba(0,0,0,0.3))",
                      }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {logoSrc ? (
                        <img
                          src={logoSrc}
                          alt={brand.name}
                          style={{
                            height: 50,
                            objectFit: "contain",
                            filter: "brightness(0) invert(1)",
                          }}
                        />
                      ) : (
                        <span
                          style={{
                            fontFamily: "'Anton', sans-serif",
                            fontSize: "2rem",
                            color: "#fff",
                            letterSpacing: "0.08em",
                            textShadow: "0 2px 12px rgba(0,0,0,0.5)",
                          }}
                        >
                          {brand.name.toUpperCase()}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Brand info */}
                  <div style={{ padding: "20px" }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginBottom: 8,
                      }}
                    >
                      <h3
                        style={{
                          fontFamily: "'Anton', sans-serif",
                          fontSize: "1.2rem",
                          color: "#fff",
                          letterSpacing: "0.06em",
                        }}
                      >
                        {brand.name.toUpperCase()}
                      </h3>
                      <span
                        style={{
                          fontFamily: "'Kantumruy Pro', sans-serif",
                          fontSize: "0.72rem",
                          color: "#7CFC89",
                          background: "rgba(53,148,61,0.12)",
                          border: "1px solid rgba(124,252,137,0.2)",
                          borderRadius: 12,
                          padding: "2px 10px",
                        }}
                      >
                        {brand.productCount} products
                      </span>
                    </div>
                    <p
                      style={{
                        fontFamily: "'Crimson Text', serif",
                        fontStyle: "italic",
                        fontSize: "0.9rem",
                        color: "rgba(255,255,255,0.5)",
                        marginBottom: 14,
                      }}
                    >
                      "{brand.tagline}"
                    </p>
                    <button
                      onClick={() => navigate("listing", { brand: brand.name })}
                      style={{
                        width: "100%",
                        background:
                          "linear-gradient(135deg, rgba(53,148,61,0.2), rgba(37,74,43,0.2))",
                        border: "1px solid rgba(53,148,61,0.3)",
                        borderRadius: 6,
                        padding: "10px",
                        color: "#7CFC89",
                        fontFamily: "'Kantumruy Pro', sans-serif",
                        fontWeight: 600,
                        fontSize: "0.82rem",
                        cursor: "pointer",
                        transition: "all 0.2s",
                        letterSpacing: "0.06em",
                      }}
                      onMouseEnter={(e) => {
                        ;(e.currentTarget as HTMLElement).style.background =
                          "#35943D"
                        ;(e.currentTarget as HTMLElement).style.color = "#fff"
                      }}
                      onMouseLeave={(e) => {
                        ;(e.currentTarget as HTMLElement).style.background =
                          "linear-gradient(135deg, rgba(53,148,61,0.2), rgba(37,74,43,0.2))"
                        ;(e.currentTarget as HTMLElement).style.color =
                          "#7CFC89"
                      }}
                    >
                      SHOP {brand.name.toUpperCase()} →
                    </button>
                  </div>

                  {/* Mini product strip */}
                  {brandProducts.length > 0 && (
                    <div
                      style={{
                        display: "flex",
                        gap: 4,
                        padding: "0 12px 12px",
                        overflowX: "auto",
                      }}
                    >
                      {brandProducts.slice(0, 3).map((p) => (
                        <button
                          key={p.id}
                          onClick={() => onProductClick(p)}
                          style={{
                            width: 64,
                            height: 64,
                            flexShrink: 0,
                            borderRadius: 6,
                            overflow: "hidden",
                            border: "1px solid rgba(255,255,255,0.08)",
                            background: "#0a0a0a",
                            padding: 0,
                            cursor: "pointer",
                          }}
                        >
                          <img
                            src={p.image}
                            alt={p.name}
                            style={{
                              width: "100%",
                              height: "100%",
                              objectFit: "cover",
                            }}
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Promo */}
      <div
        style={{
          background: "linear-gradient(90deg, #254A2B, #35943D, #254A2B)",
          padding: "32px 24px",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            fontFamily: "'Anton', sans-serif",
            fontSize: "2rem",
            color: "#fff",
            letterSpacing: "0.06em",
            marginBottom: 8,
          }}
        >
          CAN'T FIND YOUR BRAND?
        </h2>
        <p
          style={{
            fontFamily: "'Kantumruy Pro', sans-serif",
            fontSize: "0.9rem",
            color: "rgba(255,255,255,0.75)",
            marginBottom: 20,
          }}
        >
          We're always adding new brands. Subscribe to get notified.
        </p>
        <button
          style={{
            background: "#fff",
            border: "none",
            borderRadius: 6,
            padding: "12px 32px",
            color: "#35943D",
            fontFamily: "'Kantumruy Pro', sans-serif",
            fontWeight: 700,
            fontSize: "0.9rem",
            cursor: "pointer",
            transition: "all 0.2s",
          }}
        >
          Get Notified
        </button>
      </div>
    </div>
  )
}
