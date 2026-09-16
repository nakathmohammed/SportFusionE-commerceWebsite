import { useState, useCallback } from "react";
import { Product } from "./data/products";
import LoadingScreen from "./components/LoadingScreen";
import Header from "./components/Header";
import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";
import Toast, { ToastMessage } from "./components/Toast";
import BackToTop from "./components/BackToTop";
import HomePage from "./pages/HomePage";
import MenPage from "./pages/MenPage";
import WomenPage from "./pages/WomenPage";
import KidsPage from "./pages/KidsPage";
import SportsPage from "./pages/SportsPage";
import BrandsPage from "./pages/BrandsPage";
import SalePage from "./pages/SalePage";
import ProductListingPage from "./pages/ProductListingPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import SupportPage from "./pages/SupportPage";

export type Page =
  | "home"
  | "men"
  | "women"
  | "kids"
  | "sports"
  | "brands"
  | "sale"
  | "listing"
  | "detail"
  | "about"
  | "contact"
  | "faq"
  | "shipping"
  | "returns"
  | "sizeguide"
  | "trackorder";

export interface CartItem {
  product: Product;
  size: string;
  qty: number;
}

interface NavState {
  page: Page;
  opts?: Record<string, unknown>;
}

let toastCounter = 0;

export default function App() {
  const [loading, setLoading] = useState(true);
  const [navState, setNavState] = useState<NavState>({ page: "home" });
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [pageKey, setPageKey] = useState(0);

  // Cart
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  // Wishlist count (UI only)
  const [wishlistCount, setWishlistCount] = useState(0);

  // Toasts
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = useCallback((message: string, type: ToastMessage["type"] = "success", productImage?: string) => {
    const id = ++toastCounter;
    setToasts((prev) => [...prev, { id, message, type, productImage }]);
  }, []);

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const navigate = useCallback((page: Page, opts?: Record<string, unknown>) => {
    setNavState({ page, opts });
    setPageKey((k) => k + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleProductClick = useCallback((product: Product) => {
    setSelectedProduct(product);
    setNavState({ page: "detail" });
    setPageKey((k) => k + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleAddToCart = useCallback((product: Product, size: string, qty = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id && i.size === size);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id && i.size === size
            ? { ...i, qty: i.qty + qty }
            : i
        );
      }
      return [...prev, { product, size, qty }];
    });
    addToast(`${product.name} added to cart!`, "success", product.image);
  }, [addToast]);

  const handleRemoveFromCart = useCallback((productId: number, size: string) => {
    setCartItems((prev) => prev.filter((i) => !(i.product.id === productId && i.size === size)));
    addToast("Item removed from cart", "info");
  }, [addToast]);

  const handleQtyChange = useCallback((productId: number, size: string, qty: number) => {
    if (qty < 1) {
      setCartItems((prev) => prev.filter((i) => !(i.product.id === productId && i.size === size)));
      return;
    }
    setCartItems((prev) =>
      prev.map((i) =>
        i.product.id === productId && i.size === size ? { ...i, qty } : i
      )
    );
  }, []);

  const handleSearchSubmit = useCallback((query: string) => {
    navigate("listing", { search: query });
  }, [navigate]);

  const handleLoadingComplete = useCallback(() => {
    setLoading(false);
  }, []);

  const filter = navState.opts as { gender?: string; category?: string; brand?: string; sale?: boolean; search?: string; sport?: string } | undefined;

  const cartCount = cartItems.reduce((sum, i) => sum + i.qty, 0);

  const renderPage = () => {
    const commonProps = { navigate, onProductClick: handleProductClick };
    switch (navState.page) {
      case "home":
        return <HomePage key={pageKey} {...commonProps} onAddToCart={handleAddToCart} heroReady={!loading} />;
      case "men":
        return <MenPage key={pageKey} {...commonProps} onAddToCart={handleAddToCart} />;
      case "women":
        return <WomenPage key={pageKey} {...commonProps} onAddToCart={handleAddToCart} />;
      case "kids":
        return <KidsPage key={pageKey} {...commonProps} onAddToCart={handleAddToCart} />;
      case "sports":
        return <SportsPage key={pageKey} navigate={navigate} />;
      case "brands":
        return <BrandsPage key={pageKey} {...commonProps} />;
      case "sale":
        return <SalePage key={pageKey} {...commonProps} onAddToCart={handleAddToCart} />;
      case "listing":
        return <ProductListingPage key={pageKey} {...commonProps} filter={filter} onAddToCart={handleAddToCart} />;
      case "detail":
        if (!selectedProduct) { navigate("home"); return null; }
        return (
          <ProductDetailPage
            key={pageKey}
            product={selectedProduct}
            navigate={navigate}
            onProductClick={handleProductClick}
            onAddToCart={handleAddToCart}
            onBuyNow={(p, s, q) => { handleAddToCart(p, s, q); setCartOpen(true); }}
          />
        );
      case "about":
        return <SupportPage key={pageKey} type="about" navigate={navigate} />;
      case "contact":
        return <SupportPage key={pageKey} type="contact" navigate={navigate} />;
      case "faq":
        return <SupportPage key={pageKey} type="faq" navigate={navigate} />;
      case "shipping":
        return <SupportPage key={pageKey} type="shipping" navigate={navigate} />;
      case "returns":
        return <SupportPage key={pageKey} type="returns" navigate={navigate} />;
      case "sizeguide":
        return <SupportPage key={pageKey} type="sizeguide" navigate={navigate} />;
      case "trackorder":
        return <SupportPage key={pageKey} type="trackorder" navigate={navigate} />;
      default:
        return <HomePage key={pageKey} {...commonProps} onAddToCart={handleAddToCart} />;
    }
  };

  return (
    <>
      {loading && <LoadingScreen onComplete={handleLoadingComplete} />}

      <div
        style={{
          opacity: loading ? 0 : 1,
          transition: "opacity 0.6s ease",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          background: "#000",
        }}
      >
        <Header
          currentPage={navState.page}
          navigate={navigate}
          cartCount={cartCount}
          wishlistCount={wishlistCount}
          onSearchSubmit={handleSearchSubmit}
          onCartClick={() => setCartOpen(true)}
        />
        <main style={{ flex: 1 }}>
          {renderPage()}
        </main>
        <Footer navigate={navigate} />
      </div>

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onRemove={handleRemoveFromCart}
        onQtyChange={handleQtyChange}
        onCheckout={() => {
          setCartOpen(false);
          addToast("Checkout coming soon! 🎉", "info");
        }}
      />

      <Toast toasts={toasts} onDismiss={dismissToast} />
      <BackToTop />
    </>
  );
}
