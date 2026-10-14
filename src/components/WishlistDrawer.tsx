import { useEffect } from "react";
import type { Product } from "../data/products";
import { useWishlist } from "../contexts/WishlistContext";

interface Props {
  open: boolean;
  onClose: () => void;
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product, size: string) => void;
}

export default function WishlistDrawer({ open, onClose, onProductClick, onAddToCart }: Props) {
  const { items, removeFromWishlist } = useWishlist();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="sf-panel-layer" role="presentation" onMouseDown={onClose}>
      <aside
        className="sf-side-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="wishlist-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="sf-panel-header">
          <div>
            <p className="sf-panel-eyebrow">SAVED GEAR</p>
            <h2 id="wishlist-title">MY WISHLIST</h2>
          </div>
          <button className="sf-icon-button" onClick={onClose} aria-label="Close wishlist">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
          </button>
        </div>

        <div className="sf-panel-content">
          {items.length === 0 ? (
            <div className="sf-empty-state">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1 7.8 7.8 7.8-7.8 1-1.1a5.5 5.5 0 0 0 0-7.8Z" /></svg>
              <h3>YOUR WISHLIST IS EMPTY</h3>
              <p>Save products with the heart icon and they will appear here.</p>
              <button className="sf-primary-button" onClick={onClose}>Continue Shopping</button>
            </div>
          ) : (
            <div className="sf-wishlist-list">
              {items.map((product) => (
                <article className="sf-wishlist-item" key={product.id}>
                  <button
                    className="sf-wishlist-image"
                    onClick={() => {
                      onClose();
                      onProductClick(product);
                    }}
                    aria-label={`View ${product.name}`}
                  >
                    <img
                      src={product.image}
                      alt=""
                      style={product.imageFit === "contain" ? { objectFit: "contain", padding: 8 } : undefined}
                    />
                  </button>
                  <div className="sf-wishlist-copy">
                    <span>{product.brand}</span>
                    <button onClick={() => { onClose(); onProductClick(product); }}>{product.name}</button>
                    <strong>${product.price.toFixed(2)}</strong>
                    <div>
                      <button
                        className="sf-small-action"
                        onClick={() => onAddToCart(product, product.sizes?.[0] || "One Size")}
                      >
                        Add to Cart
                      </button>
                      <button className="sf-text-action" onClick={() => removeFromWishlist(product)}>Remove</button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
