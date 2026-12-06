import { useState } from "react"
import { getPromotionLabel, Product } from "../data/products"
import { useWishlist } from "../contexts/WishlistContext"

interface Props {
  product: Product
  onClick: (product: Product) => void
  onAddToCart?: (product: Product, size: string) => void
}

export default function ProductCard({ product, onClick, onAddToCart }: Props) {
  const [hovered, setHovered] = useState(false)
  const [quickAdded, setQuickAdded] = useState(false)
  const { isWishlisted, toggleWishlist } = useWishlist()
  const wishlisted = isWishlisted(product.id)
  const saleLabel = getPromotionLabel(product)
  const imagePadding =
    product.imagePadding ??
    (product.category === "Shoes"
      ? 22
      : product.category === "Accessories"
        ? 24
        : 16)

  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100,
      )
    : product.salePercent

  return (
    <div
      className="sf-product-card"
      data-product-id={product.id}
      onClick={() => onClick(product)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "rgba(255,255,255,0.03)",
        border: hovered
          ? "1px solid rgba(53,148,61,0.5)"
          : "1px solid rgba(255,255,255,0.06)",
        borderRadius: 10,
        overflow: "hidden",
        cursor: "pointer",
        transition: "all 0.25s ease",
        transform: hovered ? "translateY(-4px)" : "none",
        boxShadow: hovered ? "0 12px 40px rgba(53,148,61,0.2)" : "none",
        position: "relative",
        display: "flex",
        flexDirection: "column",
        height: "100%",
      }}
    >
      {/* Image */}
      <div
        className="sf-product-card-image"
        style={{
          position: "relative",
          overflow: "hidden",
          background:
            "linear-gradient(145deg, rgba(0,240,255,0.2), rgba(0,240,255,0.08))",
          borderBottom: "1px solid rgba(0,240,255,0.25)",
          aspectRatio: "1",
          flexShrink: 0,
        }}
      >
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
            objectPosition: "center",
            padding: imagePadding,
            transition: "transform 0.4s ease",
            transform: hovered ? "scale(1.04)" : "scale(1)",
          }}
        />

        {/* Badges */}
        <div
          style={{
            position: "absolute",
            top: 10,
            left: 10,
            display: "flex",
            flexDirection: "column",
            gap: 4,
          }}
        >
          {product.isNew && (
            <span
              style={{
                background: "#35943D",
                color: "#fff",
                fontSize: "0.6rem",
                fontFamily: "'Anton', sans-serif",
                letterSpacing: "0.1em",
                padding: "2px 8px",
                borderRadius: 3,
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
                fontSize: "0.6rem",
                fontFamily: "'Anton', sans-serif",
                letterSpacing: "0.05em",
                padding: "2px 8px",
                borderRadius: 3,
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
                fontSize: "0.58rem",
                fontFamily: "'Anton', sans-serif",
                letterSpacing: "0.05em",
                padding: "2px 7px",
                borderRadius: 3,
              }}
            >
              -{discount}%
            </span>
          )}
        </div>

        {/* Wishlist */}
        <button
          className="sf-product-card-wishlist"
          onClick={(e) => {
            e.stopPropagation()
            toggleWishlist(product)
          }}
          aria-label={
            wishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          style={{
            position: "absolute",
            top: 10,
            right: 10,
            width: 30,
            height: 30,
            borderRadius: "50%",
            background: "rgba(0,0,0,0.6)",
            border: "none",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            opacity: hovered || wishlisted ? 1 : 0,
            transition: "opacity 0.2s",
            color: wishlisted ? "#E31837" : "#fff",
          }}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill={wishlisted ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>

        {/* Quick add hover */}
        <div
          className="sf-product-card-actions"
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            display: "flex",
            transform: hovered ? "translateY(0)" : "translateY(100%)",
            transition: "transform 0.3s ease",
          }}
        >
          {onAddToCart && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                const defaultSize = product.sizes?.[0] || "M"
                onAddToCart(product, defaultSize)
                setQuickAdded(true)
                setTimeout(() => setQuickAdded(false), 1800)
              }}
              style={{
                flex: 1,
                background: quickAdded ? "#7CFC89" : "rgba(0,0,0,0.85)",
                borderTop: "1px solid rgba(53,148,61,0.4)",
                border: "none",
                padding: "9px 6px",
                textAlign: "center",
                fontFamily: "'Kantumruy Pro', sans-serif",
                fontWeight: 600,
                fontSize: "0.7rem",
                letterSpacing: "0.06em",
                color: quickAdded ? "#000" : "#7CFC89",
                cursor: "pointer",
                transition: "all 0.25s",
              }}
            >
              {quickAdded ? "✓ ADDED" : "+ CART"}
            </button>
          )}
          <button
            onClick={(e) => {
              e.stopPropagation()
              onClick(product)
            }}
            style={{
              flex: onAddToCart ? 1.5 : 3,
              background: "linear-gradient(135deg, #35943D, #254A2B)",
              border: "none",
              padding: "9px 6px",
              textAlign: "center",
              fontFamily: "'Kantumruy Pro', sans-serif",
              fontWeight: 600,
              fontSize: "0.7rem",
              letterSpacing: "0.06em",
              color: "#fff",
              cursor: "pointer",
              transition: "all 0.2s",
            }}
          >
            VIEW →
          </button>
        </div>
      </div>

      {/* Info */}
      <div
        className="sf-product-card-info"
        style={{
          padding: "14px 14px 16px",
          display: "flex",
          flexDirection: "column",
          flex: 1,
        }}
      >
        <div
          style={{
            fontFamily: "'Kantumruy Pro', sans-serif",
            fontSize: "0.7rem",
            color: "#7CFC89",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            marginBottom: 4,
            fontWeight: 600,
          }}
        >
          {product.brand}
        </div>
        <div
          style={{
            fontFamily: "'Kantumruy Pro', sans-serif",
            fontSize: "0.9rem",
            color: "#fff",
            fontWeight: 500,
            marginBottom: 8,
            minHeight: "2.5em",
            lineHeight: 1.25,
            display: "-webkit-box",
            WebkitBoxOrient: "vertical",
            WebkitLineClamp: 2,
            overflow: "hidden",
          }}
        >
          {product.name}
        </div>

        {/* Stars */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 4,
            marginBottom: 10,
          }}
        >
          <div style={{ display: "flex", gap: 1 }}>
            {[1, 2, 3, 4, 5].map((i) => (
              <svg
                key={i}
                width="11"
                height="11"
                viewBox="0 0 24 24"
                fill={
                  i <= Math.round(product.rating)
                    ? "#7CFC89"
                    : "rgba(255,255,255,0.2)"
                }
              >
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            ))}
          </div>
          <span
            style={{
              fontFamily: "'Kantumruy Pro', sans-serif",
              fontSize: "0.68rem",
              color: "rgba(255,255,255,0.4)",
            }}
          >
            ({product.reviews})
          </span>
        </div>

        {/* Price */}
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: 8,
            marginTop: "auto",
          }}
        >
          <span
            style={{
              fontFamily: "'Anton', sans-serif",
              fontSize: "1.15rem",
              color: product.isSale ? "#7CFC89" : "#fff",
              letterSpacing: "0.02em",
            }}
          >
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <span
              style={{
                fontFamily: "'Kantumruy Pro', sans-serif",
                fontSize: "0.78rem",
                color: "rgba(255,255,255,0.35)",
                textDecoration: "line-through",
              }}
            >
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
