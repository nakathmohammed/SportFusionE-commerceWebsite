import { useMemo, useState } from "react"
import {
  promotionDefinitions,
  saleProducts,
  type Product,
  type PromotionId,
} from "../data/products"
import ProductCard from "../components/ProductCard"

type Page = "home" | "men" | "women" | "kids" | "sports" | "brands" | "sale" | "listing" | "detail" | "about" | "contact" | "faq" | "shipping" | "returns" | "sizeguide" | "trackorder"

type PromotionSelection = "all" | PromotionId
type CategorySelection = "all" | "Shoes" | "Apparel" | "Accessories"

interface Props {
  navigate: (page: Page, opts?: Record<string, unknown>) => void
  onProductClick: (product: Product) => void
  onAddToCart: (product: Product, size: string) => void
  initialPromotion?: PromotionId
}

const promotionTabs: Array<{
  id: PromotionSelection
  label: string
  eyebrow: string
}> = [
  { id: "all", label: "All Sale Products", eyebrow: "Every active offer" },
  { id: "summer-sale", label: "Summer Sale", eyebrow: "Season-ready savings" },
  { id: "clearance", label: "Clearance Event", eyebrow: "Final markdowns" },
  { id: "bogo", label: "Buy 1 Get 1 Free", eyebrow: "Eligible products only" },
]

const categoryTabs: Array<{ id: CategorySelection label: string }> = [
  { id: "all", label: "Shop All Sale Products" },
  { id: "Shoes", label: "Shoes" },
  { id: "Apparel", label: "Apparel" },
  { id: "Accessories", label: "Accessories" },
]

const sectionOrder: Array<Exclude<CategorySelection, "all">> = [
  "Shoes",
  "Apparel",
  "Accessories",
]

const categoryDescriptions: Record<Exclude<CategorySelection, "all">, string> =
  {
    Shoes: "Discounted footwear selected across sports, brands, and audiences.",
    Apparel:
      "Performance clothing from active Summer, Clearance, and BOGO offers.",
    Accessories: "Eligible bags, hydration, training, and game-day essentials.",
  }

export default function SalePage({
  navigate,
  onProductClick,
  onAddToCart,
  initialPromotion,
}: Props) {
  const [activePromotion, setActivePromotion] = useState<PromotionSelection>(
    initialPromotion ?? "all",
  )
  const [activeCategory, setActiveCategory] = useState<CategorySelection>("all")

  const promotionSaleProducts = useMemo(
    () =>
      activePromotion === "all"
        ? saleProducts
        : saleProducts.filter((product) =>
            product.promotions?.includes(activePromotion),
          ),
    [activePromotion],
  )

  const visibleSections =
    activeCategory === "all" ? sectionOrder : [activeCategory]

  const activeDefinition =
    activePromotion === "all"
      ? {
          label: "All Sale Products",
          shortLabel: "SALE",
          description:
            "Explore every active SportFusion discount and promotional offer in one place.",
        }
      : promotionDefinitions[activePromotion]

  const selectPromotion = (promotion: PromotionSelection) => {
    setActivePromotion(promotion)
    setActiveCategory("all")
    navigate("sale", promotion === "all" ? undefined : { promotion })
  }

  const categoryCount = (category: CategorySelection) =>
    category === "all"
      ? promotionSaleProducts.length
      : promotionSaleProducts.filter((product) => product.category === category)
          .length

  return (
    <div
      className="animate-page-in"
      style={{ background: "#000", minHeight: "100vh" }}
    >
      <section
        className="sf-sale-hero"
        style={{
          position: "relative",
          overflow: "hidden",
          padding: "72px 24px 64px",
          textAlign: "center",
          background:
            activePromotion === "bogo"
              ? "radial-gradient(circle at 50% 0%, rgba(0,240,255,0.16), transparent 42%), linear-gradient(135deg, #06191d, #000 54%, #091516)"
              : "radial-gradient(circle at 50% 0%, rgba(227,24,55,0.18), transparent 42%), linear-gradient(135deg, #190307, #000 54%, #071517)",
          borderBottom: "1px solid rgba(0,240,255,0.18)",
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(0,240,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(0,240,255,0.035) 1px, transparent 1px)",
            backgroundSize: "42px 42px",
            maskImage:
              "linear-gradient(to bottom, rgba(0,0,0,0.9), transparent)",
          }}
        />
        <div
          style={{
            position: "relative",
            zIndex: 1,
            maxWidth: 900,
            margin: "0 auto",
          }}
        >
          <span
            style={{
              display: "inline-block",
              padding: "5px 15px",
              marginBottom: 18,
              borderRadius: 999,
              border: "1px solid rgba(0,240,255,0.35)",
              background: "rgba(0,240,255,0.09)",
              color: "#00F0FF",
              fontFamily: "'Kantumruy Pro', sans-serif",
              fontSize: "0.7rem",
              fontWeight: 700,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
            }}
          >
            {activeDefinition.shortLabel}
          </span>
          <h1
            style={{
              margin: 0,
              color: "#fff",
              fontFamily: "'Anton', sans-serif",
              fontSize: "clamp(3rem, 8vw, 6rem)",
              lineHeight: 0.95,
              letterSpacing: "0.02em",
              textTransform: "uppercase",
            }}
          >
            {activeDefinition.label}
          </h1>
          <p
            style={{
              maxWidth: 660,
              margin: "18px auto 0",
              color: "rgba(255,255,255,0.66)",
              fontFamily: "'Crimson Text', serif",
              fontSize: "clamp(1.05rem, 2.5vw, 1.35rem)",
              fontStyle: "italic",
              lineHeight: 1.5,
            }}
          >
            {activeDefinition.description}
          </p>
          {activePromotion === "bogo" && (
            <p
              style={{
                maxWidth: 700,
                margin: "16px auto 0",
                padding: "12px 16px",
                borderRadius: 8,
                background: "rgba(0,240,255,0.08)",
                color: "rgba(255,255,255,0.78)",
                fontFamily: "'Kantumruy Pro', sans-serif",
                fontSize: "0.82rem",
                lineHeight: 1.5,
              }}
            >
              Buy one eligible product from this collection and receive a second
              eligible product free. BOGO products retain their regular
              displayed price.
            </p>
          )}
        </div>
      </section>

      <section
        className="sf-sale-promotions"
        aria-label="Promotion selector"
        style={{
          padding: "22px 24px",
          borderBottom: "1px solid rgba(255,255,255,0.07)",
          background: "#070909",
        }}
      >
        <div
          className="sf-sale-promotion-grid"
          style={{
            maxWidth: 1400,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
            gap: 10,
          }}
        >
          {promotionTabs.map((promotion) => {
            const active = promotion.id === activePromotion
            const count =
              promotion.id === "all"
                ? saleProducts.length
                : saleProducts.filter((product) =>
                    product.promotions?.includes(promotion.id),
                  ).length
            return (
              <button
                key={promotion.id}
                type="button"
                onClick={() => selectPromotion(promotion.id)}
                aria-pressed={active}
                style={{
                  padding: "15px 16px",
                  borderRadius: 8,
                  border: active
                    ? "1px solid rgba(0,240,255,0.7)"
                    : "1px solid rgba(255,255,255,0.1)",
                  background: active
                    ? "linear-gradient(135deg, rgba(0,240,255,0.15), rgba(0,240,255,0.05))"
                    : "rgba(255,255,255,0.025)",
                  color: active ? "#fff" : "rgba(255,255,255,0.68)",
                  cursor: "pointer",
                  textAlign: "left",
                  transition: "all 0.2s ease",
                }}
              >
                <span
                  style={{
                    display: "block",
                    marginBottom: 3,
                    fontFamily: "'Anton', sans-serif",
                    fontSize: "0.98rem",
                    letterSpacing: "0.04em",
                  }}
                >
                  {promotion.label}
                  <span
                    style={{
                      marginLeft: 7,
                      color: "#00F0FF",
                      fontFamily: "'Kantumruy Pro', sans-serif",
                      fontSize: "0.7rem",
                    }}
                  >
                    {count}
                  </span>
                </span>
                <span
                  style={{
                    fontFamily: "'Kantumruy Pro', sans-serif",
                    fontSize: "0.7rem",
                    color: "rgba(255,255,255,0.42)",
                  }}
                >
                  {promotion.eyebrow}
                </span>
              </button>
            )
          })}
        </div>
      </section>

      <section
        className="sf-chip-strip"
        style={{
          padding: "18px 24px",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          background: "#050505",
        }}
      >
        <div
          style={{
            maxWidth: 1400,
            margin: "0 auto",
            display: "flex",
            gap: 8,
            flexWrap: "wrap",
          }}
        >
          {categoryTabs.map((category) => {
            const active = category.id === activeCategory
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveCategory(category.id)}
                aria-pressed={active}
                style={{
                  padding: "8px 16px",
                  borderRadius: 999,
                  border: active
                    ? "1px solid #E31837"
                    : "1px solid rgba(255,255,255,0.12)",
                  background: active ? "rgba(227,24,55,0.12)" : "transparent",
                  color: active ? "#FF5268" : "rgba(255,255,255,0.62)",
                  fontFamily: "'Kantumruy Pro', sans-serif",
                  fontSize: "0.78rem",
                  cursor: "pointer",
                }}
              >
                {category.label} ({categoryCount(category.id)})
              </button>
            )
          })}
        </div>
      </section>

      <div style={{ padding: "42px 24px 84px" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          {visibleSections.map((category) => {
            const sectionProducts = promotionSaleProducts.filter(
              (product) => product.category === category,
            )
            return (
              <section
                key={category}
                aria-labelledby={`sale-${category.toLowerCase()}`}
                style={{ marginBottom: 56 }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "space-between",
                    gap: 16,
                    marginBottom: 22,
                  }}
                >
                  <div>
                    <p
                      style={{
                        marginBottom: 5,
                        color: "#00F0FF",
                        fontFamily: "'Kantumruy Pro', sans-serif",
                        fontSize: "0.67rem",
                        letterSpacing: "0.18em",
                        textTransform: "uppercase",
                      }}
                    >
                      {activeDefinition.label}
                    </p>
                    <h2
                      id={`sale-${category.toLowerCase()}`}
                      style={{
                        color: "#fff",
                        fontFamily: "'Anton', sans-serif",
                        fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
                        letterSpacing: "0.04em",
                        textTransform: "uppercase",
                      }}
                    >
                      {category}
                    </h2>
                    <p
                      style={{
                        marginTop: 5,
                        color: "rgba(255,255,255,0.45)",
                        fontFamily: "'Kantumruy Pro', sans-serif",
                        fontSize: "0.78rem",
                      }}
                    >
                      {categoryDescriptions[category]}
                    </p>
                  </div>
                  <span
                    style={{
                      color: "rgba(255,255,255,0.38)",
                      fontFamily: "'Kantumruy Pro', sans-serif",
                      fontSize: "0.76rem",
                    }}
                  >
                    {sectionProducts.length}{" "}
                    {sectionProducts.length === 1 ? "product" : "products"}
                  </span>
                </div>

                {sectionProducts.length ? (
                  <div
                    className="sf-product-grid"
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "repeat(auto-fill, minmax(220px, 1fr))",
                      gap: 20,
                    }}
                  >
                    {sectionProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        onClick={onProductClick}
                        onAddToCart={onAddToCart}
                      />
                    ))}
                  </div>
                ) : (
                  <div
                    style={{
                      padding: "42px 24px",
                      borderRadius: 10,
                      border: "1px dashed rgba(0,240,255,0.2)",
                      background: "rgba(0,240,255,0.035)",
                      color: "rgba(255,255,255,0.45)",
                      textAlign: "center",
                      fontFamily: "'Kantumruy Pro', sans-serif",
                      fontSize: "0.86rem",
                    }}
                  >
                    No eligible {category.toLowerCase()} are assigned to this
                    promotion.
                  </div>
                )}
              </section>
            )
          })}
        </div>
      </div>
    </div>
  )
}
