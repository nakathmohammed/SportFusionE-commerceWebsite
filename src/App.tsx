import { useState, useCallback, useEffect, useMemo, useRef } from "react"
import { brands, products, Product, PromotionId } from "./data/products"
import LoadingScreen from "./components/LoadingScreen"
import Header from "./components/Header"
import Footer from "./components/Footer"
import CartDrawer from "./components/CartDrawer"
import Toast, { ToastMessage } from "./components/Toast"
import BackToTop from "./components/BackToTop"
import WishlistDrawer from "./components/WishlistDrawer"
import AccountPanel from "./components/AccountPanel"
import { WishlistProvider } from "./contexts/WishlistContext"
import HomePage from "./pages/HomePage"
import MenPage from "./pages/MenPage"
import WomenPage from "./pages/WomenPage"
import KidsPage from "./pages/KidsPage"
import SportsPage from "./pages/SportsPage"
import BrandsPage from "./pages/BrandsPage"
import SalePage from "./pages/SalePage"
import ProductListingPage from "./pages/ProductListingPage"
import ProductDetailPage from "./pages/ProductDetailPage"
import SupportPage from "./pages/SupportPage"
import { APPROVED_SPORTS } from "./constants/catalog"

export type Page = "home" | "men" | "women" | "kids" | "sports" | "brands" | "sale" | "listing" | "detail" | "about" | "contact" | "faq" | "shipping" | "returns" | "sizeguide" | "trackorder"

export interface CartItem {
  product: Product
  size: string
  qty: number
}

interface NavState {
  page: Page
  opts?: Record<string, unknown>
}

interface ShoppingOrigin {
  url: string
  scrollY: number
  productId: number
  reopenWishlist: boolean
  detailDepth: number
}

let toastCounter = 0

const pagePaths: Partial<Record<Page, string>> = {
  home: "/",
  men: "/men",
  women: "/women",
  kids: "/kids",
  sports: "/sports",
  brands: "/brands",
  sale: "/sale",
  about: "/about",
  contact: "/contact",
  faq: "/faq",
  shipping: "/shipping",
  returns: "/returns",
  sizeguide: "/size-guide",
  trackorder: "/track-order",
}

const brandSlug = (name: string) => name.toLowerCase().replace(/\s+/g, "-")
const supportedSports = APPROVED_SPORTS
const sportSlug = (name: string) => name.toLowerCase().replace(/\s+/g, "-")

const getRouteFromLocation = (): { nav: NavState product: Product | null } => {
  const path = window.location.pathname.replace(/\/+$/, "") || "/"
  if (path === "/sale") {
    const promotion = new URLSearchParams(window.location.search).get(
      "promotion",
    )
    const validPromotions: PromotionId[] = ["summer-sale", "clearance", "bogo"]
    return {
      nav: {
        page: "sale",
        opts: validPromotions.includes(promotion as PromotionId)
          ? { promotion }
          : undefined,
      },
      product: null,
    }
  }
  const sportMatch = path.match(/^\/sports\/([^/]+)$/)
  if (sportMatch) {
    const sport = supportedSports.find(
      (item) => sportSlug(item) === decodeURIComponent(sportMatch[1]),
    )
    if (sport)
      return { nav: { page: "listing", opts: { sport } }, product: null }
  }
  const brandMatch = path.match(/^\/brands\/([^/]+)$/)
  if (brandMatch) {
    const brand = brands.find(
      (item) => brandSlug(item.name) === decodeURIComponent(brandMatch[1]),
    )
    if (brand)
      return {
        nav: { page: "listing", opts: { brand: brand.name } },
        product: null,
      }
  }

  const productMatch = path.match(/^\/products\/(\d+)$/)
  if (productMatch) {
    const product =
      products.find((item) => item.id === Number(productMatch[1])) ?? null
    if (product) return { nav: { page: "detail" }, product }
  }

  if (path === "/products") {
    const params = new URLSearchParams(window.location.search)
    const opts: Record<string, string | boolean> = Object.fromEntries(
      params.entries(),
    )
    if (params.has("sale")) opts.sale = params.get("sale") === "true"
    return { nav: { page: "listing", opts }, product: null }
  }

  const page = (Object.entries(pagePaths).find(
    ([, route]) => route === path,
  )?.[0] ?? "home") as Page
  return { nav: { page }, product: null }
}

const getNavigationUrl = (page: Page, opts?: Record<string, unknown>) => {
  if (page === "sale" && typeof opts?.promotion === "string") {
    return `/sale?promotion=${encodeURIComponent(opts.promotion)}`
  }
  if (
    page === "listing" &&
    typeof opts?.sport === "string" &&
    !opts.brand &&
    !opts.search
  ) {
    return `/sports/${sportSlug(opts.sport)}`
  }
  if (page === "listing" && typeof opts?.brand === "string") {
    return `/brands/${brandSlug(opts.brand)}`
  }
  if (page === "listing") {
    const params = new URLSearchParams()
    Object.entries(opts ?? {}).forEach(([key, value]) => {
      if (typeof value === "string" || typeof value === "boolean")
        params.set(key, String(value))
    })
    const query = params.toString()
    return `/products${query ? `?${query}` : ""}`
  }
  return pagePaths[page] ?? "/"
}

const scrollImmediately = (top: number) => {
  const root = document.documentElement
  const previousBehavior = root.style.scrollBehavior
  root.style.scrollBehavior = "auto"
  window.scrollTo({ top })
  root.style.scrollBehavior = previousBehavior
}

export default function App() {
  const initialRoute = getRouteFromLocation()
  const initialBrowseNav: NavState =
    initialRoute.nav.page === "detail" && initialRoute.product
      ? {
          page: "listing",
          opts: { brand: initialRoute.product.brand },
        }
      : initialRoute.nav
  const [introVisible, setIntroVisible] = useState(true)
  const [appReady, setAppReady] = useState(false)
  const [navState, setNavState] = useState<NavState>(initialBrowseNav)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(
    initialRoute.product,
  )
  const selectedProductRef = useRef<Product | null>(initialRoute.product)
  const shoppingOriginRef = useRef<ShoppingOrigin | null>(null)
  const [pageKey, setPageKey] = useState(0)

  // Cart
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [cartOpen, setCartOpen] = useState(false)

  // Shared, persistent wishlist
  const [wishlistIds, setWishlistIds] = useState<Set<number>>(() => {
    try {
      const stored = JSON.parse(
        window.localStorage.getItem("sportfusion-wishlist") ?? "[]",
      )
      const activeProductIds = new Set(products.map((product) => product.id))
      return new Set(
        Array.isArray(stored)
          ? stored.filter(
              (id) => typeof id === "number" && activeProductIds.has(id),
            )
          : [],
      )
    } catch {
      return new Set()
    }
  })
  const [wishlistOpen, setWishlistOpen] = useState(false)
  const [accountOpen, setAccountOpen] = useState(false)

  // Toasts
  const [toasts, setToasts] = useState<ToastMessage[]>([])

  const addToast = useCallback(
    (
      message: string,
      type: ToastMessage["type"] = "success",
      productImage?: string,
    ) => {
      const id = ++toastCounter
      setToasts((prev) => [...prev, { id, message, type, productImage }])
    },
    [],
  )

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  useEffect(() => {
    window.localStorage.setItem(
      "sportfusion-wishlist",
      JSON.stringify(Array.from(wishlistIds)),
    )
  }, [wishlistIds])

  useEffect(() => {
    const previous = window.history.scrollRestoration
    window.history.scrollRestoration = "manual"
    return () => {
      window.history.scrollRestoration = previous
    }
  }, [])

  const toggleWishlist = useCallback(
    (product: Product) => {
      const next = new Set(wishlistIds)
      const removing = next.has(product.id)
      if (removing) next.delete(product.id)
      else next.add(product.id)
      setWishlistIds(next)
      addToast(
        `${product.name} ${removing ? "removed from" : "added to"} wishlist`,
        removing ? "info" : "success",
        product.image,
      )
    },
    [addToast, wishlistIds],
  )

  const removeFromWishlist = useCallback(
    (product: Product) => {
      if (!wishlistIds.has(product.id)) return
      const next = new Set(wishlistIds)
      next.delete(product.id)
      setWishlistIds(next)
      addToast(`${product.name} removed from wishlist`, "info", product.image)
    },
    [addToast, wishlistIds],
  )

  const wishlistItems = useMemo(
    () => products.filter((product) => wishlistIds.has(product.id)),
    [wishlistIds],
  )

  const wishlistValue = useMemo(
    () => ({
      items: wishlistItems,
      isWishlisted: (productId: number) => wishlistIds.has(productId),
      toggleWishlist,
      removeFromWishlist,
    }),
    [wishlistIds, wishlistItems, toggleWishlist, removeFromWishlist],
  )

  const navigate = useCallback((page: Page, opts?: Record<string, unknown>) => {
    selectedProductRef.current = null
    shoppingOriginRef.current = null
    setSelectedProduct(null)
    setNavState({ page, opts })
    setPageKey((k) => k + 1)
    window.history.pushState({}, "", getNavigationUrl(page, opts))
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [])

  const restoreShoppingOrigin = useCallback((origin: ShoppingOrigin) => {
    selectedProductRef.current = null
    shoppingOriginRef.current = null
    setSelectedProduct(null)
    setWishlistOpen(origin.reopenWishlist)

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const maxScroll = Math.max(
          0,
          document.documentElement.scrollHeight - window.innerHeight,
        )
        if (origin.scrollY <= maxScroll + 2) {
          scrollImmediately(origin.scrollY)
          return
        }

        document
          .querySelector<HTMLElement>(`[data-product-id="${origin.productId}"]`)
          ?.scrollIntoView({ block: "center" })
      })
    })
  }, [])

  const handleProductClick = useCallback(
    (product: Product) => {
      if (!selectedProductRef.current) {
        shoppingOriginRef.current = {
          url: `${window.location.pathname}${window.location.search}${window.location.hash}`,
          scrollY: window.scrollY,
          productId: product.id,
          reopenWishlist: wishlistOpen,
          detailDepth: 1,
        }
      } else if (shoppingOriginRef.current) {
        shoppingOriginRef.current.detailDepth += 1
      }

      selectedProductRef.current = product
      setSelectedProduct(product)
      setWishlistOpen(false)
      window.history.pushState({}, "", `/products/${product.id}`)
      scrollImmediately(0)
    },
    [wishlistOpen],
  )

  const handleBackToShopping = useCallback(() => {
    const origin = shoppingOriginRef.current
    if (origin) {
      window.history.go(-origin.detailDepth)
      return
    }

    const product = selectedProductRef.current
    if (product) navigate("listing", { brand: product.brand })
    else navigate("home")
  }, [navigate])

  useEffect(() => {
    const handlePopState = () => {
      const route = getRouteFromLocation()
      const origin = shoppingOriginRef.current
      const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`

      if (route.product) {
        selectedProductRef.current = route.product
        setSelectedProduct(route.product)
        if (origin) origin.detailDepth = Math.max(1, origin.detailDepth - 1)
        scrollImmediately(0)
        return
      }

      if (selectedProductRef.current && origin && currentUrl === origin.url) {
        restoreShoppingOrigin(origin)
        return
      }

      selectedProductRef.current = null
      shoppingOriginRef.current = null
      setNavState(route.nav)
      setSelectedProduct(null)
      setPageKey((key) => key + 1)
      window.scrollTo({ top: 0 })
    }
    window.addEventListener("popstate", handlePopState)
    return () => window.removeEventListener("popstate", handlePopState)
  }, [restoreShoppingOrigin])

  const handleAddToCart = useCallback(
    (product: Product, size: string, qty = 1) => {
      setCartItems((prev) => {
        const existing = prev.find(
          (i) => i.product.id === product.id && i.size === size,
        )
        if (existing) {
          return prev.map((i) =>
            i.product.id === product.id && i.size === size
              ? { ...i, qty: i.qty + qty }
              : i,
          )
        }
        return [...prev, { product, size, qty }]
      })
      addToast(`${product.name} added to cart!`, "success", product.image)
    },
    [addToast],
  )

  const handleRemoveFromCart = useCallback(
    (productId: number, size: string) => {
      setCartItems((prev) =>
        prev.filter((i) => !(i.product.id === productId && i.size === size)),
      )
      addToast("Item removed from cart", "info")
    },
    [addToast],
  )

  const handleQtyChange = useCallback(
    (productId: number, size: string, qty: number) => {
      if (qty < 1) {
        setCartItems((prev) =>
          prev.filter((i) => !(i.product.id === productId && i.size === size)),
        )
        return
      }
      setCartItems((prev) =>
        prev.map((i) =>
          i.product.id === productId && i.size === size ? { ...i, qty } : i,
        ),
      )
    },
    [],
  )

  const handleSearchSubmit = useCallback(
    (query: string) => {
      navigate("listing", { search: query })
    },
    [navigate],
  )

  const handleIntroReady = useCallback(() => {
    setAppReady(true)
  }, [])

  const handleIntroComplete = useCallback(() => {
    setIntroVisible(false)
  }, [])

  const filter = navState.opts as {
    gender?: string
    category?: string
    brand?: string
    sale?: boolean
    search?: string
    sport?: string
    promotion?: PromotionId
  } | undefined

  const cartCount = cartItems.reduce((sum, i) => sum + i.qty, 0)

  const renderPage = () => {
    const commonProps = { navigate, onProductClick: handleProductClick }
    switch (navState.page) {
      case "home":
        return (
          <HomePage
            key={pageKey}
            {...commonProps}
            onAddToCart={handleAddToCart}
            onSearchSubmit={handleSearchSubmit}
            heroReady={appReady}
          />
        )
      case "men":
        return (
          <MenPage
            key={pageKey}
            {...commonProps}
            onAddToCart={handleAddToCart}
          />
        )
      case "women":
        return (
          <WomenPage
            key={pageKey}
            {...commonProps}
            onAddToCart={handleAddToCart}
          />
        )
      case "kids":
        return (
          <KidsPage
            key={pageKey}
            {...commonProps}
            onAddToCart={handleAddToCart}
          />
        )
      case "sports":
        return <SportsPage key={pageKey} navigate={navigate} />
      case "brands":
        return <BrandsPage key={pageKey} {...commonProps} />
      case "sale":
        return (
          <SalePage
            key={pageKey}
            {...commonProps}
            onAddToCart={handleAddToCart}
            initialPromotion={filter?.promotion}
          />
        )
      case "listing":
        return (
          <ProductListingPage
            key={pageKey}
            {...commonProps}
            filter={filter}
            onAddToCart={handleAddToCart}
          />
        )
      case "about":
        return <SupportPage key={pageKey} type="about" navigate={navigate} />
      case "contact":
        return <SupportPage key={pageKey} type="contact" navigate={navigate} />
      case "faq":
        return <SupportPage key={pageKey} type="faq" navigate={navigate} />
      case "shipping":
        return <SupportPage key={pageKey} type="shipping" navigate={navigate} />
      case "returns":
        return <SupportPage key={pageKey} type="returns" navigate={navigate} />
      case "sizeguide":
        return (
          <SupportPage key={pageKey} type="sizeguide" navigate={navigate} />
        )
      case "trackorder":
        return (
          <SupportPage key={pageKey} type="trackorder" navigate={navigate} />
        )
      default:
        return (
          <HomePage
            key={pageKey}
            {...commonProps}
            onAddToCart={handleAddToCart}
            onSearchSubmit={handleSearchSubmit}
          />
        )
    }
  }

  return (
    <WishlistProvider value={wishlistValue}>
      {introVisible && (
        <LoadingScreen
          onReady={handleIntroReady}
          onComplete={handleIntroComplete}
        />
      )}

      <div
        style={{
          opacity: appReady ? 1 : 0,
          transition: "opacity 0.6s ease",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          background: "#000",
        }}
      >
        <Header
          currentPage={selectedProduct ? "detail" : navState.page}
          activeSport={filter?.sport}
          navigate={navigate}
          cartCount={cartCount}
          wishlistCount={wishlistItems.length}
          onSearchSubmit={handleSearchSubmit}
          onCartClick={() => setCartOpen(true)}
          onWishlistClick={() => setWishlistOpen(true)}
          onAccountClick={() => setAccountOpen(true)}
        />
        <main style={{ flex: 1 }}>
          <div
            aria-hidden={selectedProduct ? true : undefined}
            style={{ display: selectedProduct ? "none" : "block" }}
          >
            {renderPage()}
          </div>
          {selectedProduct && (
            <ProductDetailPage
              product={selectedProduct}
              navigate={navigate}
              onBack={handleBackToShopping}
              onProductClick={handleProductClick}
              onAddToCart={handleAddToCart}
              onBuyNow={(p, s, q) => {
                handleAddToCart(p, s, q)
                setCartOpen(true)
              }}
            />
          )}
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
          setCartOpen(false)
          addToast("Checkout coming soon! 🎉", "info")
        }}
      />

      <WishlistDrawer
        open={wishlistOpen}
        onClose={() => setWishlistOpen(false)}
        onProductClick={handleProductClick}
        onAddToCart={handleAddToCart}
      />
      <AccountPanel open={accountOpen} onClose={() => setAccountOpen(false)} />
      <Toast toasts={toasts} onDismiss={dismissToast} />
      <BackToTop />
    </WishlistProvider>
  )
}
