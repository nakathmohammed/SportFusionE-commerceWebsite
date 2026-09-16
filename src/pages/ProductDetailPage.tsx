import { useState } from "react";
import { Product, products } from "../data/products";
import ProductCard from "../components/ProductCard";

type Page = "home" | "men" | "women" | "kids" | "sports" | "brands" | "sale" | "listing" | "detail";

interface Props {
  product: Product;
  navigate: (page: Page, opts?: Record<string, unknown>) => void;
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product, size: string, qty?: number) => void;
}

export default function ProductDetailPage({ product, navigate, onProductClick, onAddToCart }: Props) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<number>(0);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const [activeTab, setActiveTab] = useState<"description" | "specs" | "reviews">("description");
  const [wishlisted, setWishlisted] = useState(false);

  const related = products
    .filter((p) => p.id !== product.id && (p.brand === product.brand || p.gender === product.gender))
    .slice(0, 4);

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  const handleAddToCart = () => {
    if (!selectedSize) {
      // Highlight sizes section briefly
      const sizesEl = document.getElementById("size-selector");
      if (sizesEl) {
        sizesEl.style.outline = "2px solid #E31837";
        sizesEl.style.borderRadius = "6px";
        setTimeout(() => { sizesEl.style.outline = "none"; }, 1400);
      }
      return;
    }
    onAddToCart(product, selectedSize, quantity);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const reviewSamples = [
    { name: "James T.", rating: 5, date: "Aug 2026", text: "Absolutely love these. Fit perfectly and look amazing. Great quality for the price." },
    { name: "Sophie M.", rating: 4, date: "Jul 2026", text: "Really comfortable and stylish. Delivery was super fast from SportFusion." },
    { name: "Amir K.", rating: 5, date: "Jun 2026", text: "Third pair I've bought from this brand through SportFusion. Never disappointed." },
  ];

  return (
    <div className="animate-page-in" style={{ background: "#000", minHeight: "100vh" }}>
      {/* Breadcrumb */}
      <div style={{ padding: "16px 24px", borderBottom: "1px solid rgba(255,255,255,0.06)", background: "#080808" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", display: "flex", alignItems: "center", gap: 8, fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.78rem" }}>
          <button onClick={() => navigate("home")} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.4)", cursor: "pointer", fontFamily: "inherit", fontSize: "inherit", padding: 0 }}>Home</button>
          <span style={{ color: "rgba(255,255,255,0.2)" }}>›</span>
          <button onClick={() => navigate("listing")} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.4)", cursor: "pointer", fontFamily: "inherit", fontSize: "inherit", padding: 0 }}>Products</button>
          <span style={{ color: "rgba(255,255,255,0.2)" }}>›</span>
          <span style={{ color: "#7CFC89" }}>{product.name}</span>
        </div>
      </div>

      {/* Main product section */}
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "40px 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60 }} className="grid-cols-1 lg:grid-cols-2">
          {/* Image panel */}
          <div>
            <div
              style={{
                borderRadius: 12,
                overflow: "hidden",
                background: "rgba(20,30,20,0.4)",
                border: "1px solid rgba(53,148,61,0.15)",
                aspectRatio: "1",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
              }}
            >
              <img
                src={product.image}
                alt={product.name}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transition: "transform 0.4s ease",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "scale(1.04)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = "scale(1)"; }}
              />

              {/* Badges */}
              <div style={{ position: "absolute", top: 16, left: 16, display: "flex", flexDirection: "column", gap: 6 }}>
                {product.isNew && (
                  <span style={{ background: "#35943D", color: "#fff", fontFamily: "'Anton', sans-serif", fontSize: "0.65rem", letterSpacing: "0.1em", padding: "4px 10px", borderRadius: 4 }}>
                    NEW
                  </span>
                )}
                {discount && (
                  <span style={{ background: "linear-gradient(135deg, #E31837, #FF4757)", color: "#fff", fontFamily: "'Anton', sans-serif", fontSize: "0.65rem", letterSpacing: "0.08em", padding: "4px 10px", borderRadius: 4 }}>
                    -{discount}%
                  </span>
                )}
              </div>

              {/* Wishlist */}
              <button
                onClick={() => setWishlisted(!wishlisted)}
                style={{
                  position: "absolute",
                  top: 16,
                  right: 16,
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  background: "rgba(0,0,0,0.6)",
                  border: "1px solid rgba(255,255,255,0.15)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  color: wishlisted ? "#E31837" : "#fff",
                  transition: "all 0.2s",
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill={wishlisted ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </button>
            </div>

            {/* Thumbnails row */}
            <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
              {[product.image, product.image, product.image].map((img, i) => (
                <div
                  key={i}
                  style={{
                    width: 72,
                    height: 72,
                    borderRadius: 6,
                    overflow: "hidden",
                    border: i === 0 ? "2px solid #35943D" : "1px solid rgba(255,255,255,0.1)",
                    cursor: "pointer",
                    flex: "0 0 auto",
                  }}
                >
                  <img src={img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", opacity: i === 0 ? 1 : 0.5 }} />
                </div>
              ))}
            </div>
          </div>

          {/* Info panel */}
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {/* Brand + name */}
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                <span
                  style={{
                    fontFamily: "'Kantumruy Pro', sans-serif",
                    fontSize: "0.72rem",
                    letterSpacing: "0.2em",
                    color: "#7CFC89",
                    textTransform: "uppercase",
                    fontWeight: 600,
                  }}
                >
                  {product.brand}
                </span>
                {product.sport && (
                  <span
                    style={{
                      padding: "2px 10px",
                      borderRadius: 10,
                      border: "1px solid rgba(124,252,137,0.25)",
                      fontFamily: "'Kantumruy Pro', sans-serif",
                      fontSize: "0.65rem",
                      color: "rgba(124,252,137,0.7)",
                    }}
                  >
                    {product.sport}
                  </span>
                )}
              </div>
              <h1
                style={{
                  fontFamily: "'Anton', sans-serif",
                  fontSize: "clamp(1.8rem, 4vw, 2.6rem)",
                  color: "#fff",
                  letterSpacing: "0.02em",
                  lineHeight: 1.1,
                }}
              >
                {product.name.toUpperCase()}
              </h1>
            </div>

            {/* Rating */}
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ display: "flex", gap: 2 }}>
                {[1, 2, 3, 4, 5].map((i) => (
                  <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill={i <= Math.round(product.rating) ? "#7CFC89" : "rgba(255,255,255,0.15)"}>
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                ))}
              </div>
              <span style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.85rem", color: "#7CFC89", fontWeight: 600 }}>
                {product.rating}
              </span>
              <span style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.82rem", color: "rgba(255,255,255,0.4)" }}>
                ({product.reviews} reviews)
              </span>
            </div>

            {/* Price */}
            <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
              <span
                style={{
                  fontFamily: "'Anton', sans-serif",
                  fontSize: "2.2rem",
                  color: product.isSale ? "#7CFC89" : "#fff",
                  letterSpacing: "0.02em",
                  textShadow: product.isSale ? "0 0 20px rgba(124,252,137,0.3)" : undefined,
                }}
              >
                £{product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <>
                  <span style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "1.1rem", color: "rgba(255,255,255,0.3)", textDecoration: "line-through" }}>
                    £{product.originalPrice.toFixed(2)}
                  </span>
                  <span style={{ background: "linear-gradient(135deg, #E31837, #FF4757)", borderRadius: 4, padding: "3px 10px", fontFamily: "'Anton', sans-serif", fontSize: "0.8rem", color: "#fff", letterSpacing: "0.04em" }}>
                    SAVE {discount}%
                  </span>
                </>
              )}
            </div>

            {/* Color selector */}
            {product.colors && product.colors.length > 0 && (
              <div>
                <p style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.78rem", color: "rgba(255,255,255,0.45)", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 10 }}>
                  Colour
                </p>
                <div style={{ display: "flex", gap: 10 }}>
                  {product.colors.map((color, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedColor(i)}
                      style={{
                        width: 30,
                        height: 30,
                        borderRadius: "50%",
                        background: color,
                        border: selectedColor === i ? "3px solid #7CFC89" : "2px solid rgba(255,255,255,0.2)",
                        cursor: "pointer",
                        boxShadow: selectedColor === i ? "0 0 10px rgba(124,252,137,0.4)" : undefined,
                        transition: "all 0.2s",
                        outline: "none",
                      }}
                      title={color}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Size selector */}
            {product.sizes && product.sizes.length > 0 && (
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                  <p style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.78rem", color: "rgba(255,255,255,0.45)", letterSpacing: "0.12em", textTransform: "uppercase" }}>
                    Size {selectedSize ? `— ${selectedSize}` : ""}
                  </p>
                  <button style={{ background: "none", border: "none", fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.75rem", color: "#7CFC89", cursor: "pointer", textDecoration: "underline" }}>
                    Size Guide
                  </button>
                </div>
                <div id="size-selector" style={{ display: "flex", gap: 8, flexWrap: "wrap", transition: "outline 0.2s" }}>
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: 6,
                        border: selectedSize === size ? "2px solid #7CFC89" : "1px solid rgba(255,255,255,0.15)",
                        background: selectedSize === size ? "rgba(53,148,61,0.2)" : "transparent",
                        color: selectedSize === size ? "#7CFC89" : "rgba(255,255,255,0.7)",
                        fontFamily: "'Kantumruy Pro', sans-serif",
                        fontSize: "0.85rem",
                        fontWeight: selectedSize === size ? 600 : 400,
                        cursor: "pointer",
                        transition: "all 0.15s",
                      }}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div>
              <p style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.78rem", color: "rgba(255,255,255,0.45)", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 10 }}>
                Quantity
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: 0, width: "fit-content", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 6, overflow: "hidden" }}>
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  style={{ width: 40, height: 40, background: "rgba(255,255,255,0.05)", border: "none", color: "#fff", fontSize: "1.2rem", cursor: "pointer", transition: "all 0.15s" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#35943D"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.05)"; }}
                >
                  −
                </button>
                <span style={{ width: 48, textAlign: "center", fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.9rem", color: "#fff" }}>
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  style={{ width: 40, height: 40, background: "rgba(255,255,255,0.05)", border: "none", color: "#fff", fontSize: "1.2rem", cursor: "pointer", transition: "all 0.15s" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#35943D"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.05)"; }}
                >
                  +
                </button>
              </div>
            </div>

            {/* CTA buttons */}
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <button
                onClick={handleAddToCart}
                style={{
                  flex: 1,
                  minWidth: 160,
                  padding: "16px 24px",
                  background: addedToCart ? "#7CFC89" : "linear-gradient(135deg, #35943D, #254A2B)",
                  border: "none",
                  borderRadius: 8,
                  color: addedToCart ? "#000" : "#fff",
                  fontFamily: "'Kantumruy Pro', sans-serif",
                  fontWeight: 700,
                  fontSize: "0.95rem",
                  cursor: "pointer",
                  letterSpacing: "0.06em",
                  transition: "all 0.3s",
                  boxShadow: addedToCart ? "0 0 24px rgba(124,252,137,0.4)" : undefined,
                }}
              >
                {addedToCart ? "✓ ADDED TO CART" : "ADD TO CART"}
              </button>
              <button
                style={{
                  padding: "16px 24px",
                  background: "#fff",
                  border: "none",
                  borderRadius: 8,
                  color: "#000",
                  fontFamily: "'Kantumruy Pro', sans-serif",
                  fontWeight: 700,
                  fontSize: "0.95rem",
                  cursor: "pointer",
                  letterSpacing: "0.06em",
                  transition: "all 0.2s",
                  flexShrink: 0,
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#C4F2B6"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "#fff"; }}
              >
                BUY NOW
              </button>
            </div>

            {/* Trust badges */}
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", paddingTop: 4 }}>
              {[
                { icon: "🚚", text: "Free shipping over £50" },
                { icon: "↩️", text: "30-day returns" },
                { icon: "✅", text: "100% authentic" },
              ].map((badge) => (
                <div key={badge.text} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ fontSize: "0.85rem" }}>{badge.icon}</span>
                  <span style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.75rem", color: "rgba(255,255,255,0.45)" }}>{badge.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ marginTop: 60, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ display: "flex", gap: 0, borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
            {(["description", "specs", "reviews"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  padding: "16px 28px",
                  background: "none",
                  border: "none",
                  borderBottom: activeTab === tab ? "2px solid #35943D" : "2px solid transparent",
                  color: activeTab === tab ? "#7CFC89" : "rgba(255,255,255,0.5)",
                  fontFamily: "'Kantumruy Pro', sans-serif",
                  fontWeight: activeTab === tab ? 600 : 400,
                  fontSize: "0.88rem",
                  cursor: "pointer",
                  letterSpacing: "0.05em",
                  textTransform: "capitalize",
                  transition: "all 0.2s",
                }}
              >
                {tab === "reviews" ? `Reviews (${product.reviews})` : tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          <div style={{ padding: "28px 0" }}>
            {activeTab === "description" && (
              <div style={{ maxWidth: 720 }}>
                <p style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.95rem", color: "rgba(255,255,255,0.7)", lineHeight: 1.8, marginBottom: 16 }}>
                  {product.description}
                </p>
                <p style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.9rem", color: "rgba(255,255,255,0.55)", lineHeight: 1.7 }}>
                  Available exclusively through SportFusion — your one-stop destination for the world's top sportswear brands. Every item is 100% authentic and quality-checked.
                </p>
              </div>
            )}

            {activeTab === "specs" && (
              <div style={{ maxWidth: 560 }}>
                {[
                  ["Brand", product.brand],
                  ["Category", product.category],
                  ["Sport", product.sport || "Multi-sport"],
                  ["Target", product.gender.charAt(0).toUpperCase() + product.gender.slice(1)],
                  ["Available Sizes", product.sizes?.join(", ") || "See chart"],
                  ["Available Colours", product.colors?.length + " colours" || "1"],
                ].map(([key, val]) => (
                  <div
                    key={key}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      padding: "12px 0",
                      borderBottom: "1px solid rgba(255,255,255,0.05)",
                    }}
                  >
                    <span style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.85rem", color: "rgba(255,255,255,0.4)" }}>{key}</span>
                    <span style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.85rem", color: "#fff", fontWeight: 500 }}>{val}</span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "reviews" && (
              <div style={{ maxWidth: 720 }}>
                {reviewSamples.map((review) => (
                  <div
                    key={review.name}
                    style={{
                      padding: "20px",
                      border: "1px solid rgba(255,255,255,0.06)",
                      borderRadius: 8,
                      background: "rgba(255,255,255,0.02)",
                      marginBottom: 12,
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                      <div>
                        <p style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.88rem", color: "#fff", fontWeight: 600, marginBottom: 4 }}>{review.name}</p>
                        <div style={{ display: "flex", gap: 2 }}>
                          {[1, 2, 3, 4, 5].map((i) => (
                            <svg key={i} width="12" height="12" viewBox="0 0 24 24" fill={i <= review.rating ? "#7CFC89" : "rgba(255,255,255,0.15)"}>
                              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                            </svg>
                          ))}
                        </div>
                      </div>
                      <span style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.72rem", color: "rgba(255,255,255,0.3)" }}>{review.date}</span>
                    </div>
                    <p style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.85rem", color: "rgba(255,255,255,0.6)", lineHeight: 1.6 }}>{review.text}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div style={{ marginTop: 40 }}>
            <h2 style={{ fontFamily: "'Anton', sans-serif", fontSize: "1.8rem", color: "#fff", letterSpacing: "0.04em", marginBottom: 24 }}>
              YOU MAY ALSO LIKE
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 18 }}>
              {related.map((p) => (
                <ProductCard key={p.id} product={p} onClick={onProductClick} onAddToCart={(prod, size) => onAddToCart(prod, size)} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
