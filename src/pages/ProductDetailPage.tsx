import { useState, useMemo, useEffect } from "react"
import { getPromotionLabel, Product, products } from "../data/products"
import ProductCard from "../components/ProductCard"
import { useWishlist } from "../contexts/WishlistContext"

type Page = "home" | "men" | "women" | "kids" | "sports" | "brands" | "sale" | "listing" | "detail" | "about" | "contact" | "faq" | "shipping" | "returns" | "sizeguide" | "trackorder"

interface Props {
  product: Product
  navigate: (page: Page, opts?: Record<string, unknown>) => void
  onBack: () => void
  onProductClick: (product: Product) => void
  onAddToCart: (product: Product, size: string, qty?: number) => void
  onBuyNow: (product: Product, size: string, qty: number) => void
}

// Derive 3 distinct Unsplash crops from a single product image URL
function deriveThumbUrls(imageUrl: string): [string, string, string] {
  const base = imageUrl.split("?")[0]
  return [
    `${base}?w=600&h=600&fit=crop&crop=center&auto=format`,
    `${base}?w=600&h=600&fit=crop&crop=top&auto=format`,
    `${base}?w=600&h=600&fit=crop&crop=bottom&auto=format`,
  ]
}

// For colour selection: slightly different crop per colour index
function colorImageUrl(imageUrl: string, colorIndex: number): string {
  const crops = ["center", "top", "bottom", "entropy", "faces"]
  const base = imageUrl.split("?")[0]
  return `${base}?w=600&h=600&fit=crop&crop=${crops[colorIndex % crops.length]}&auto=format`
}

const SIZE_GUIDE = {
  footwear: [
    { uk: "4", eu: "37", us: "5" },
    { uk: "5", eu: "38", us: "6" },
    { uk: "6", eu: "39", us: "7" },
    { uk: "7", eu: "40.5", us: "8" },
    { uk: "8", eu: "42", us: "9" },
    { uk: "9", eu: "43", us: "10" },
    { uk: "10", eu: "44.5", us: "11" },
    { uk: "11", eu: "46", us: "12" },
    { uk: "12", eu: "47", us: "13" },
  ],
  apparel: [
    { size: "XS", chest: '32–34"', waist: '26–28"', hip: '34–36"' },
    { size: "S", chest: '34–36"', waist: '28–30"', hip: '36–38"' },
    { size: "M", chest: '38–40"', waist: '30–32"', hip: '38–40"' },
    { size: "L", chest: '42–44"', waist: '32–34"', hip: '40–42"' },
    { size: "XL", chest: '46–48"', waist: '34–36"', hip: '42–44"' },
    { size: "XXL", chest: '50–52"', waist: '36–38"', hip: '44–46"' },
  ],
}

export default function ProductDetailPage({
  product,
  navigate,
  onBack,
  onProductClick,
  onAddToCart,
  onBuyNow,
}: Props) {
  const thumbs = useMemo(() => deriveThumbUrls(product.image), [product.image])
  const containedImage = product.imageFit === "contain"
  const saleLabel = getPromotionLabel(product)

  const [activeImage, setActiveImage] = useState(thumbs[0])
  const [activeThumbnail, setActiveThumbnail] = useState(0)
  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [selectedColor, setSelectedColor] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [addedToCart, setAddedToCart] = useState(false)
  const [sizeError, setSizeError] = useState(false)
  const [activeTab, setActiveTab] =
    useState<"description" | "specs" | "reviews">("description")
  const { isWishlisted, toggleWishlist } = useWishlist()
  const wishlisted = isWishlisted(product.id)
  const [showSizeGuide, setShowSizeGuide] = useState(false)
  const [imageLoading, setImageLoading] = useState(false)

  // Reset state when product changes
  useEffect(() => {
    const t = deriveThumbUrls(product.image)
    setActiveImage(t[0])
    setActiveThumbnail(0)
    setSelectedSize(null)
    setSelectedColor(0)
    setQuantity(1)
    setAddedToCart(false)
    setSizeError(false)
  }, [product.id])

  const related = useMemo(
    () =>
      products
        .filter(
          (p) =>
            p.id !== product.id &&
            (p.brand === product.brand || p.sport === product.sport),
        )
        .slice(0, 4),
    [product.id, product.brand, product.sport],
  )

  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100,
      )
    : null

  const isFootwear = product.category === "Shoes"
  const sizeGuideType = isFootwear ? "footwear" : "apparel"

  const selectThumbnail = (idx: number) => {
    setActiveThumbnail(idx)
    setImageLoading(true)
    setActiveImage(thumbs[idx])
  }

  const selectColor = (idx: number) => {
    setSelectedColor(idx)
    setImageLoading(true)
    setActiveImage(colorImageUrl(product.image, idx))
    setActiveThumbnail(-1) // deselect thumbnail when color chosen
  }

  const requireSize = (): boolean => {
    if (!product.sizes?.length) return true
    if (selectedSize) return true
    setSizeError(true)
    setTimeout(() => setSizeError(false), 700)
    return false
  }

  const handleAddToCart = () => {
    if (!requireSize()) return
    onAddToCart(product, selectedSize ?? "One Size", quantity)
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2200)
  }

  const handleBuyNow = () => {
    if (!requireSize()) return
    onBuyNow(product, selectedSize ?? "One Size", quantity)
  }

  const reviewSamples = [
    {
      name: "James T.",
      rating: 5,
      date: "Aug 2026",
      text: "Absolutely love these. Fit perfectly and look amazing. Great quality for the price.",
    },
    {
      name: "Sophie M.",
      rating: 4,
      date: "Jul 2026",
      text: "Really comfortable and stylish. Delivery was super fast from SportFusion.",
    },
    {
      name: "Amir K.",
      rating: 5,
      date: "Jun 2026",
      text: "Third pair I've bought from this brand through SportFusion. Never disappointed.",
    },
  ]

  return (
    <>
      <div
        className="animate-page-in"
        style={{ background: "#000", minHeight: "100vh" }}
      >
        {/* Breadcrumb */}
        <div
          style={{
            padding: "14px 24px",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
            background: "#080808",
          }}
        >
          <div
            className="sf-detail-breadcrumb"
            style={{
              maxWidth: 1400,
              margin: "0 auto",
              display: "flex",
              alignItems: "center",
              gap: 8,
              fontFamily: "'Kantumruy Pro', sans-serif",
              fontSize: "0.78rem",
            }}
          >
            <button
              className="sf-back-to-shopping"
              type="button"
              onClick={onBack}
              aria-label="Back to Shopping"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              <span>Back to Shopping</span>
            </button>
            <span className="sf-detail-breadcrumb-divider" aria-hidden="true" />
            <button
              onClick={() => navigate("home")}
              style={{
                background: "none",
                border: "none",
                color: "rgba(255,255,255,0.4)",
                cursor: "pointer",
                fontFamily: "inherit",
                fontSize: "inherit",
                padding: 0,
              }}
            >
              Home
            </button>
            <span style={{ color: "rgba(255,255,255,0.2)" }}>›</span>
            <button
              onClick={() => navigate("listing")}
              style={{
                background: "none",
                border: "none",
                color: "rgba(255,255,255,0.4)",
                cursor: "pointer",
                fontFamily: "inherit",
                fontSize: "inherit",
                padding: 0,
              }}
            >
              Products
            </button>
            <span style={{ color: "rgba(255,255,255,0.2)" }}>›</span>
            <span style={{ color: "#7CFC89" }}>{product.name}</span>
          </div>
        </div>

        {/* Main product section */}
        <div
          className="sf-detail-shell"
          style={{ maxWidth: 1400, margin: "0 auto", padding: "40px 24px" }}
        >
          <div
            className="sf-detail-grid"
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56 }}
          >
            {/* ── IMAGE PANEL ── */}
            <div className="sf-detail-gallery">
              {/* Main image */}
              <div
                style={{
                  borderRadius: 14,
                  overflow: "hidden",
                  background:
                    "linear-gradient(145deg, rgba(0,240,255,0.2), rgba(0,240,255,0.08))",
                  border: "1px solid rgba(0,240,255,0.28)",
                  aspectRatio: "1",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                }}
              >
                <img
                  key={activeImage}
                  src={activeImage}
                  alt={product.name}
                  onLoad={() => setImageLoading(false)}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: containedImage ? "contain" : "cover",
                    padding: containedImage
                      ? Math.max(product.imagePadding ?? 24, 12)
                      : 0,
                    transition: "opacity 0.3s ease, transform 0.4s ease",
                    opacity: imageLoading ? 0.4 : 1,
                    transform: imageLoading ? "scale(1.03)" : "scale(1)",
                  }}
                />

                {/* Badges */}
                <div
                  style={{
                    position: "absolute",
                    top: 16,
                    left: 16,
                    display: "flex",
                    flexDirection: "column",
                    gap: 6,
                  }}
                >
                  {product.isNew && (
                    <span
                      style={{
                        background: "#35943D",
                        color: "#fff",
                        fontFamily: "'Anton', sans-serif",
                        fontSize: "0.65rem",
                        letterSpacing: "0.1em",
                        padding: "4px 10px",
                        borderRadius: 4,
                      }}
                    >
                      NEW
                    </span>
                  )}
                  {saleLabel && (
                    <span
                      style={{
                        background: "linear-gradient(135deg, #E31837, #FF4757)",
                        color: "#fff",
                        fontFamily: "'Anton', sans-serif",
                        fontSize: "0.65rem",
                        letterSpacing: "0.08em",
                        padding: "4px 10px",
                        borderRadius: 4,
                      }}
                    >
                      {saleLabel}
                    </span>
                  )}
                  {discount && !product.promotions?.includes("bogo") && (
                    <span
                      style={{
                        width: "fit-content",
                        background: "rgba(0,0,0,0.78)",
                        border: "1px solid rgba(255,255,255,0.18)",
                        color: "#fff",
                        fontFamily: "'Anton', sans-serif",
                        fontSize: "0.62rem",
                        letterSpacing: "0.06em",
                        padding: "4px 9px",
                        borderRadius: 4,
                      }}
                    >
                      -{discount}%
                    </span>
                  )}
                </div>

                {/* Wishlist */}
                <button
                  onClick={() => toggleWishlist(product)}
                  aria-label={
                    wishlisted
                      ? `Remove ${product.name} from wishlist`
                      : `Add ${product.name} to wishlist`
                  }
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
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill={wishlisted ? "currentColor" : "none"}
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                </button>
              </div>

              {/* Thumbnail row */}
              <div
                className="sf-detail-thumbnails"
                style={{ display: "flex", gap: 10, marginTop: 12 }}
              >
                {thumbs.map((thumb, i) => {
                  const active = activeThumbnail === i
                  const labels = ["Front", "Top", "Detail"]
                  return (
                    <button
                      key={i}
                      onClick={() => selectThumbnail(i)}
                      style={{
                        width: 80,
                        height: 80,
                        borderRadius: 8,
                        overflow: "hidden",
                        border: active
                          ? "2px solid #35943D"
                          : "1px solid rgba(255,255,255,0.1)",
                        cursor: "pointer",
                        flex: "0 0 auto",
                        padding: 0,
                        position: "relative",
                        background: containedImage
                          ? "rgba(0,240,255,0.1)"
                          : "#0a0a0a",
                        transition: "all 0.2s",
                        boxShadow: active
                          ? "0 0 12px rgba(53,148,61,0.35)"
                          : "none",
                        outline: "none",
                      }}
                    >
                      <img
                        src={thumb}
                        alt={labels[i]}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: containedImage ? "contain" : "cover",
                          padding: containedImage ? 8 : 0,
                          opacity: active ? 1 : 0.6,
                          transition: "opacity 0.2s",
                        }}
                      />
                      <div
                        style={{
                          position: "absolute",
                          bottom: 0,
                          left: 0,
                          right: 0,
                          background: "rgba(0,0,0,0.55)",
                          fontFamily: "'Kantumruy Pro', sans-serif",
                          fontSize: "0.6rem",
                          color: active ? "#7CFC89" : "rgba(255,255,255,0.6)",
                          textAlign: "center",
                          padding: "2px 0",
                          letterSpacing: "0.04em",
                        }}
                      >
                        {labels[i]}
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* ── INFO PANEL ── */}
            <div
              className="sf-detail-info"
              style={{ display: "flex", flexDirection: "column", gap: 22 }}
            >
              {/* Brand + name */}
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    marginBottom: 8,
                  }}
                >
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
                    fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)",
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
                    <svg
                      key={i}
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill={
                        i <= Math.round(product.rating)
                          ? "#7CFC89"
                          : "rgba(255,255,255,0.15)"
                      }
                    >
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  ))}
                </div>
                <span
                  style={{
                    fontFamily: "'Kantumruy Pro', sans-serif",
                    fontSize: "0.85rem",
                    color: "#7CFC89",
                    fontWeight: 600,
                  }}
                >
                  {product.rating}
                </span>
                <span
                  style={{
                    fontFamily: "'Kantumruy Pro', sans-serif",
                    fontSize: "0.82rem",
                    color: "rgba(255,255,255,0.35)",
                  }}
                >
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
                    textShadow: product.isSale
                      ? "0 0 20px rgba(124,252,137,0.3)"
                      : undefined,
                  }}
                >
                  ${product.price.toFixed(2)}
                </span>
                {product.originalPrice && (
                  <>
                    <span
                      style={{
                        fontFamily: "'Kantumruy Pro', sans-serif",
                        fontSize: "1.05rem",
                        color: "rgba(255,255,255,0.3)",
                        textDecoration: "line-through",
                      }}
                    >
                      ${product.originalPrice.toFixed(2)}
                    </span>
                    <span
                      style={{
                        background: "linear-gradient(135deg, #E31837, #FF4757)",
                        borderRadius: 4,
                        padding: "3px 10px",
                        fontFamily: "'Anton', sans-serif",
                        fontSize: "0.8rem",
                        color: "#fff",
                        letterSpacing: "0.04em",
                      }}
                    >
                      SAVE {discount}%
                    </span>
                  </>
                )}
              </div>
              {product.promotions?.includes("bogo") && (
                <p
                  style={{
                    marginTop: -10,
                    padding: "10px 12px",
                    borderRadius: 6,
                    background: "rgba(0,240,255,0.08)",
                    border: "1px solid rgba(0,240,255,0.2)",
                    color: "rgba(255,255,255,0.72)",
                    fontFamily: "'Kantumruy Pro', sans-serif",
                    fontSize: "0.78rem",
                    lineHeight: 1.45,
                  }}
                >
                  Buy one eligible product and receive a second eligible BOGO
                  product free. This product keeps its regular displayed price.
                </p>
              )}

              {/* Colour selector */}
              {product.colors && product.colors.length > 0 && (
                <div>
                  <p
                    style={{
                      fontFamily: "'Kantumruy Pro', sans-serif",
                      fontSize: "0.75rem",
                      color: "rgba(255,255,255,0.45)",
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      marginBottom: 10,
                    }}
                  >
                    Colour —{" "}
                    <span
                      style={{
                        color: "#fff",
                        letterSpacing: 0,
                        textTransform: "none",
                      }}
                    >
                      {product.colors[selectedColor]}
                    </span>
                  </p>
                  <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                    {product.colors.map((color, i) => (
                      <button
                        key={i}
                        onClick={() => selectColor(i)}
                        title={color}
                        style={{
                          width: 32,
                          height: 32,
                          borderRadius: "50%",
                          background: color,
                          border:
                            selectedColor === i
                              ? "3px solid #7CFC89"
                              : "2px solid rgba(255,255,255,0.2)",
                          cursor: "pointer",
                          boxShadow:
                            selectedColor === i
                              ? "0 0 12px rgba(124,252,137,0.5)"
                              : undefined,
                          transition: "all 0.2s",
                          outline: "none",
                          transform:
                            selectedColor === i ? "scale(1.15)" : "scale(1)",
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Size selector */}
              {product.sizes && product.sizes.length > 0 && (
                <div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: 10,
                    }}
                  >
                    <p
                      style={{
                        fontFamily: "'Kantumruy Pro', sans-serif",
                        fontSize: "0.75rem",
                        color: sizeError ? "#E31837" : "rgba(255,255,255,0.45)",
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        transition: "color 0.2s",
                      }}
                    >
                      Size{selectedSize ? ` — ${selectedSize}` : ""}
                      {sizeError ? " — Please select a size" : ""}
                    </p>
                    <button
                      onClick={() => setShowSizeGuide(true)}
                      style={{
                        background: "none",
                        border: "none",
                        fontFamily: "'Kantumruy Pro', sans-serif",
                        fontSize: "0.75rem",
                        color: "#7CFC89",
                        cursor: "pointer",
                        textDecoration: "underline",
                        padding: 0,
                      }}
                    >
                      Size Guide
                    </button>
                  </div>
                  <div
                    id="size-selector"
                    style={{
                      display: "flex",
                      gap: 8,
                      flexWrap: "wrap",
                      padding: sizeError ? "8px" : "0",
                      borderRadius: 8,
                      border: sizeError
                        ? "2px solid #E31837"
                        : "2px solid transparent",
                      transition: "border-color 0.2s, padding 0.2s",
                      animation: sizeError ? "shake 0.4s ease" : "none",
                    }}
                  >
                    {product.sizes.map((size) => {
                      const selected = selectedSize === size
                      return (
                        <button
                          key={size}
                          onClick={() => {
                            setSelectedSize(size)
                            setSizeError(false)
                          }}
                          style={{
                            minWidth: 48,
                            height: 48,
                            padding: "0 8px",
                            borderRadius: 6,
                            border: selected
                              ? "2px solid #7CFC89"
                              : "1px solid rgba(255,255,255,0.15)",
                            background: selected
                              ? "rgba(53,148,61,0.2)"
                              : "transparent",
                            color: selected
                              ? "#7CFC89"
                              : "rgba(255,255,255,0.7)",
                            fontFamily: "'Kantumruy Pro', sans-serif",
                            fontSize: "0.85rem",
                            fontWeight: selected ? 600 : 400,
                            cursor: "pointer",
                            transition: "all 0.15s",
                            boxShadow: selected
                              ? "0 0 10px rgba(53,148,61,0.3)"
                              : "none",
                          }}
                        >
                          {size}
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div>
                <p
                  style={{
                    fontFamily: "'Kantumruy Pro', sans-serif",
                    fontSize: "0.75rem",
                    color: "rgba(255,255,255,0.45)",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    marginBottom: 10,
                  }}
                >
                  Quantity
                </p>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    width: "fit-content",
                    border: "1px solid rgba(255,255,255,0.15)",
                    borderRadius: 8,
                    overflow: "hidden",
                  }}
                >
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    style={{
                      width: 44,
                      height: 44,
                      background: "rgba(255,255,255,0.05)",
                      border: "none",
                      color: "#fff",
                      fontSize: "1.2rem",
                      cursor: "pointer",
                      transition: "all 0.15s",
                    }}
                    onMouseEnter={(e) => {
                      ;(e.currentTarget as HTMLElement).style.background =
                        "#35943D"
                    }}
                    onMouseLeave={(e) => {
                      ;(e.currentTarget as HTMLElement).style.background =
                        "rgba(255,255,255,0.05)"
                    }}
                  >
                    −
                  </button>
                  <span
                    style={{
                      width: 52,
                      textAlign: "center",
                      fontFamily: "'Kantumruy Pro', sans-serif",
                      fontSize: "0.95rem",
                      color: "#fff",
                      fontWeight: 600,
                    }}
                  >
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    style={{
                      width: 44,
                      height: 44,
                      background: "rgba(255,255,255,0.05)",
                      border: "none",
                      color: "#fff",
                      fontSize: "1.2rem",
                      cursor: "pointer",
                      transition: "all 0.15s",
                    }}
                    onMouseEnter={(e) => {
                      ;(e.currentTarget as HTMLElement).style.background =
                        "#35943D"
                    }}
                    onMouseLeave={(e) => {
                      ;(e.currentTarget as HTMLElement).style.background =
                        "rgba(255,255,255,0.05)"
                    }}
                  >
                    +
                  </button>
                </div>
              </div>

              {/* CTA buttons */}
              <div
                className="sf-detail-actions"
                style={{ display: "flex", gap: 12, flexWrap: "wrap" }}
              >
                <button
                  onClick={handleAddToCart}
                  style={{
                    flex: 1,
                    minWidth: 160,
                    padding: "16px 24px",
                    background: addedToCart
                      ? "#7CFC89"
                      : "linear-gradient(135deg, #35943D, #254A2B)",
                    border: "none",
                    borderRadius: 8,
                    color: addedToCart ? "#000" : "#fff",
                    fontFamily: "'Kantumruy Pro', sans-serif",
                    fontWeight: 700,
                    fontSize: "0.95rem",
                    cursor: "pointer",
                    letterSpacing: "0.06em",
                    transition: "all 0.3s",
                    boxShadow: addedToCart
                      ? "0 0 24px rgba(124,252,137,0.45)"
                      : undefined,
                  }}
                >
                  {addedToCart ? "✓ ADDED TO CART" : "ADD TO CART"}
                </button>
                <button
                  onClick={handleBuyNow}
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
                  onMouseEnter={(e) => {
                    ;(e.currentTarget as HTMLElement).style.background =
                      "#C4F2B6"
                  }}
                  onMouseLeave={(e) => {
                    ;(e.currentTarget as HTMLElement).style.background = "#fff"
                  }}
                >
                  BUY NOW
                </button>
              </div>

              {/* Trust badges */}
              <div
                style={{
                  display: "flex",
                  gap: 16,
                  flexWrap: "wrap",
                  paddingTop: 4,
                }}
              >
                {[
                  { icon: "🚚", text: "Free shipping over $50" },
                  { icon: "↩️", text: "30-day returns" },
                  { icon: "✅", text: "100% authentic" },
                ].map((badge) => (
                  <div
                    key={badge.text}
                    style={{ display: "flex", alignItems: "center", gap: 6 }}
                  >
                    <span style={{ fontSize: "0.85rem" }}>{badge.icon}</span>
                    <span
                      style={{
                        fontFamily: "'Kantumruy Pro', sans-serif",
                        fontSize: "0.75rem",
                        color: "rgba(255,255,255,0.4)",
                      }}
                    >
                      {badge.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div
            className="sf-detail-tabs"
            style={{
              marginTop: 60,
              borderTop: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            <div
              style={{
                display: "flex",
                borderBottom: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              {(["description", "specs", "reviews"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  style={{
                    padding: "16px 28px",
                    background: "none",
                    border: "none",
                    borderBottom:
                      activeTab === tab
                        ? "2px solid #35943D"
                        : "2px solid transparent",
                    color:
                      activeTab === tab ? "#7CFC89" : "rgba(255,255,255,0.5)",
                    fontFamily: "'Kantumruy Pro', sans-serif",
                    fontWeight: activeTab === tab ? 600 : 400,
                    fontSize: "0.88rem",
                    cursor: "pointer",
                    letterSpacing: "0.05em",
                    textTransform: "capitalize",
                    transition: "all 0.2s",
                    marginBottom: -1,
                  }}
                >
                  {tab === "reviews"
                    ? `Reviews (${product.reviews})`
                    : tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

            <div style={{ padding: "32px 0" }}>
              {activeTab === "description" && (
                <div style={{ maxWidth: 720 }}>
                  <p
                    style={{
                      fontFamily: "'Kantumruy Pro', sans-serif",
                      fontSize: "0.95rem",
                      color: "rgba(255,255,255,0.7)",
                      lineHeight: 1.8,
                      marginBottom: 16,
                    }}
                  >
                    {product.description}
                  </p>
                  <p
                    style={{
                      fontFamily: "'Kantumruy Pro', sans-serif",
                      fontSize: "0.9rem",
                      color: "rgba(255,255,255,0.45)",
                      lineHeight: 1.7,
                    }}
                  >
                    Available exclusively through SportFusion — every item is
                    100% authentic and quality-checked before dispatch.
                  </p>
                </div>
              )}

              {activeTab === "specs" && (
                <div style={{ maxWidth: 560 }}>
                  {[
                    ["Brand", product.brand],
                    ["Category", product.category],
                    ["Sport", product.sport || "Multi-sport"],
                    [
                      "Gender",
                      product.gender.charAt(0).toUpperCase() +
                        product.gender.slice(1),
                    ],
                    [
                      "Available Sizes",
                      product.sizes?.join(", ") || "One Size",
                    ],
                    [
                      "Available Colours",
                      `${product.colors?.length ?? 1} colour${
                        (product.colors?.length ?? 1) !== 1 ? "s" : ""
                      }`,
                    ],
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
                      <span
                        style={{
                          fontFamily: "'Kantumruy Pro', sans-serif",
                          fontSize: "0.85rem",
                          color: "rgba(255,255,255,0.4)",
                        }}
                      >
                        {key}
                      </span>
                      <span
                        style={{
                          fontFamily: "'Kantumruy Pro', sans-serif",
                          fontSize: "0.85rem",
                          color: "#fff",
                          fontWeight: 500,
                        }}
                      >
                        {val}
                      </span>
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
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "flex-start",
                          marginBottom: 8,
                        }}
                      >
                        <div>
                          <p
                            style={{
                              fontFamily: "'Kantumruy Pro', sans-serif",
                              fontSize: "0.88rem",
                              color: "#fff",
                              fontWeight: 600,
                              marginBottom: 4,
                            }}
                          >
                            {review.name}
                          </p>
                          <div style={{ display: "flex", gap: 2 }}>
                            {[1, 2, 3, 4, 5].map((i) => (
                              <svg
                                key={i}
                                width="12"
                                height="12"
                                viewBox="0 0 24 24"
                                fill={
                                  i <= review.rating
                                    ? "#7CFC89"
                                    : "rgba(255,255,255,0.15)"
                                }
                              >
                                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                              </svg>
                            ))}
                          </div>
                        </div>
                        <span
                          style={{
                            fontFamily: "'Kantumruy Pro', sans-serif",
                            fontSize: "0.72rem",
                            color: "rgba(255,255,255,0.3)",
                          }}
                        >
                          {review.date}
                        </span>
                      </div>
                      <p
                        style={{
                          fontFamily: "'Kantumruy Pro', sans-serif",
                          fontSize: "0.85rem",
                          color: "rgba(255,255,255,0.6)",
                          lineHeight: 1.6,
                        }}
                      >
                        {review.text}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Related products */}
          {related.length > 0 && (
            <div style={{ marginTop: 40 }}>
              <h2
                style={{
                  fontFamily: "'Anton', sans-serif",
                  fontSize: "1.8rem",
                  color: "#fff",
                  letterSpacing: "0.04em",
                  marginBottom: 24,
                }}
              >
                YOU MAY ALSO LIKE
              </h2>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
                  gap: 18,
                }}
              >
                {related.map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    onClick={onProductClick}
                    onAddToCart={onAddToCart}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── SIZE GUIDE MODAL ── */}
      {showSizeGuide && (
        <div
          onClick={() => setShowSizeGuide(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.8)",
            zIndex: 1000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 24,
            backdropFilter: "blur(4px)",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#0d0d0d",
              border: "1px solid rgba(53,148,61,0.25)",
              borderRadius: 16,
              padding: 36,
              maxWidth: 560,
              width: "100%",
              maxHeight: "80vh",
              overflowY: "auto",
              boxShadow: "0 24px 80px rgba(0,0,0,0.6)",
            }}
          >
            {/* Modal header */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                marginBottom: 24,
              }}
            >
              <div>
                <h2
                  style={{
                    fontFamily: "'Anton', sans-serif",
                    fontSize: "1.6rem",
                    color: "#fff",
                    letterSpacing: "0.04em",
                    marginBottom: 4,
                  }}
                >
                  SIZE GUIDE
                </h2>
                <p
                  style={{
                    fontFamily: "'Kantumruy Pro', sans-serif",
                    fontSize: "0.8rem",
                    color: "rgba(255,255,255,0.4)",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                  }}
                >
                  {sizeGuideType === "footwear" ? "Footwear" : "Apparel"} ·{" "}
                  {product.brand}
                </p>
              </div>
              <button
                onClick={() => setShowSizeGuide(false)}
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "none",
                  borderRadius: "50%",
                  width: 36,
                  height: 36,
                  color: "#fff",
                  fontSize: "1rem",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                ✕
              </button>
            </div>

            {/* Measuring tip */}
            <div
              style={{
                background: "rgba(53,148,61,0.08)",
                border: "1px solid rgba(53,148,61,0.2)",
                borderRadius: 8,
                padding: "12px 16px",
                marginBottom: 20,
              }}
            >
              <p
                style={{
                  fontFamily: "'Kantumruy Pro', sans-serif",
                  fontSize: "0.8rem",
                  color: "rgba(255,255,255,0.65)",
                  lineHeight: 1.6,
                }}
              >
                {sizeGuideType === "footwear"
                  ? "Measure foot length from heel to longest toe. If between sizes, size up for running and court shoes."
                  : "Measurements are body measurements, not garment measurements. For performance fits, size up if between sizes."}
              </p>
            </div>

            {/* Footwear table */}
            {sizeGuideType === "footwear" && (
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr>
                    {["UK", "EU", "US"].map((h) => (
                      <th
                        key={h}
                        style={{
                          fontFamily: "'Anton', sans-serif",
                          fontSize: "0.8rem",
                          color: "#7CFC89",
                          letterSpacing: "0.1em",
                          padding: "10px 8px",
                          borderBottom: "1px solid rgba(53,148,61,0.2)",
                          textAlign: "center",
                        }}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {SIZE_GUIDE.footwear.map((row, i) => (
                    <tr
                      key={row.uk}
                      style={{
                        background:
                          i % 2 === 0
                            ? "rgba(255,255,255,0.02)"
                            : "transparent",
                      }}
                    >
                      {[row.uk, row.eu, row.us].map((val, j) => (
                        <td
                          key={j}
                          style={{
                            fontFamily: "'Kantumruy Pro', sans-serif",
                            fontSize: "0.85rem",
                            color: "#fff",
                            padding: "10px 8px",
                            textAlign: "center",
                            borderBottom: "1px solid rgba(255,255,255,0.04)",
                          }}
                        >
                          {val}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {/* Apparel table */}
            {sizeGuideType === "apparel" && (
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr>
                    {["Size", "Chest", "Waist", "Hip"].map((h) => (
                      <th
                        key={h}
                        style={{
                          fontFamily: "'Anton', sans-serif",
                          fontSize: "0.8rem",
                          color: "#7CFC89",
                          letterSpacing: "0.1em",
                          padding: "10px 8px",
                          borderBottom: "1px solid rgba(53,148,61,0.2)",
                          textAlign: "center",
                        }}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {SIZE_GUIDE.apparel.map((row, i) => (
                    <tr
                      key={row.size}
                      style={{
                        background:
                          i % 2 === 0
                            ? "rgba(255,255,255,0.02)"
                            : "transparent",
                      }}
                    >
                      {[row.size, row.chest, row.waist, row.hip].map(
                        (val, j) => (
                          <td
                            key={j}
                            style={{
                              fontFamily: "'Kantumruy Pro', sans-serif",
                              fontSize: "0.85rem",
                              color: j === 0 ? "#7CFC89" : "#fff",
                              fontWeight: j === 0 ? 600 : 400,
                              padding: "10px 8px",
                              textAlign: "center",
                              borderBottom: "1px solid rgba(255,255,255,0.04)",
                            }}
                          >
                            {val}
                          </td>
                        ),
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            <button
              onClick={() => setShowSizeGuide(false)}
              style={{
                marginTop: 28,
                width: "100%",
                padding: "13px",
                background: "linear-gradient(135deg, #35943D, #254A2B)",
                border: "none",
                borderRadius: 8,
                color: "#fff",
                fontFamily: "'Kantumruy Pro', sans-serif",
                fontWeight: 600,
                fontSize: "0.9rem",
                cursor: "pointer",
                letterSpacing: "0.06em",
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(-6px); }
          40% { transform: translateX(6px); }
          60% { transform: translateX(-4px); }
          80% { transform: translateX(4px); }
        }
      `}</style>
    </>
  )
}
