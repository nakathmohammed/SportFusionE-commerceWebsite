import { useState, useCallback, useEffect } from "react";
import { Product } from "./data/products";
import LoadingScreen from "./components/LoadingScreen";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import MenPage from "./pages/MenPage";
import WomenPage from "./pages/WomenPage";
import KidsPage from "./pages/KidsPage";
import SportsPage from "./pages/SportsPage";
import BrandsPage from "./pages/BrandsPage";
import SalePage from "./pages/SalePage";
import ProductListingPage from "./pages/ProductListingPage";
import ProductDetailPage from "./pages/ProductDetailPage";

type Page =
  | "home"
  | "men"
  | "women"
  | "kids"
  | "sports"
  | "brands"
  | "sale"
  | "listing"
  | "detail";

interface NavState {
  page: Page;
  opts?: Record<string, unknown>;
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [navState, setNavState] = useState<NavState>({ page: "home" });
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [pageKey, setPageKey] = useState(0);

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

  const handleSearchSubmit = useCallback((query: string) => {
    navigate("listing", { search: query });
  }, [navigate]);

  const handleLoadingComplete = useCallback(() => {
    setLoading(false);
  }, []);

  const filter = navState.opts as { gender?: string; category?: string; brand?: string; sale?: boolean; search?: string } | undefined;

  const renderPage = () => {
    switch (navState.page) {
      case "home":
        return <HomePage key={pageKey} navigate={navigate} onProductClick={handleProductClick} />;
      case "men":
        return <MenPage key={pageKey} navigate={navigate} onProductClick={handleProductClick} />;
      case "women":
        return <WomenPage key={pageKey} navigate={navigate} onProductClick={handleProductClick} />;
      case "kids":
        return <KidsPage key={pageKey} navigate={navigate} onProductClick={handleProductClick} />;
      case "sports":
        return <SportsPage key={pageKey} navigate={navigate} />;
      case "brands":
        return <BrandsPage key={pageKey} navigate={navigate} onProductClick={handleProductClick} />;
      case "sale":
        return <SalePage key={pageKey} navigate={navigate} onProductClick={handleProductClick} />;
      case "listing":
        return <ProductListingPage key={pageKey} navigate={navigate} onProductClick={handleProductClick} filter={filter} />;
      case "detail":
        if (!selectedProduct) {
          navigate("home");
          return null;
        }
        return <ProductDetailPage key={pageKey} product={selectedProduct} navigate={navigate} onProductClick={handleProductClick} />;
      default:
        return <HomePage key={pageKey} navigate={navigate} onProductClick={handleProductClick} />;
    }
  };

  return (
    <>
      {loading && <LoadingScreen onComplete={handleLoadingComplete} />}
      <div
        style={{
          opacity: loading ? 0 : 1,
          transition: "opacity 0.5s ease 0.1s",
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
        />
        <main style={{ flex: 1 }}>
          {renderPage()}
        </main>
        <Footer navigate={navigate} />
      </div>
    </>
  );
}
