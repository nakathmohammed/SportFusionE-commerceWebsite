import { useState, useEffect, useRef } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { products, featuredProducts, saleProducts, sportCategories, brands } from "../data/products";
import type { Product } from "../data/products";
import ProductCard from "../components/ProductCard";
import heroBG from "@/imports/hero_BG.png";
import nikeShoe from "@/imports/Nike_Hero_shoe.png";
import adidasShoe from "@/imports/Addidas_Hero_Shoe.png";
import pumaShirt from "@/imports/Puma_Hero_T_Shirt.png";
import uaShirt from "@/imports/Under_Armour_Hero_Tshirt.png";
import reebokShoe from "@/imports/Rebock_Hero_Shoe.png";
import nikeLogo from "@/imports/Nike_logo-removebg-preview.png";
import adidasLogo from "@/imports/Addidas_logo-removebg-preview.png";
import pumaLogo from "@/imports/Puma_logo-removebg-preview.png";
import uaLogo from "@/imports/Under_Armour_logo-removebg-preview.png";
import reebokLogo from "@/imports/Rebock_logo-removebg-preview.png";

type Page = "home" | "men" | "women" | "kids" | "sports" | "brands" | "sale" | "listing" | "detail";

interface Props {
  navigate: (page: Page, opts?: Record<string, unknown>) => void;
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product, size: string) => void;
}

const brandLogos = [
  { name: "Nike", img: null as string | null, style: { fontFamily: "'Anton', sans-serif", fontSize: "1.4rem", fontStyle: "italic", letterSpacing: "0.05em" } },
  { name: "adidas", img: null as string | null, style: { fontFamily: "'Anton', sans-serif", fontSize: "1.3rem", letterSpacing: "0.05em" } },
  { name: "PUMA", img: null as string | null, style: { fontFamily: "'Anton', sans-serif", fontSize: "1.4rem", letterSpacing: "0.12em" } },
  { name: "UNDER ARMOUR", img: null as string | null, style: { fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.78rem", letterSpacing: "0.15em", fontWeight: 700 } },
  { name: "Reebok", img: null as string | null, style: { fontFamily: "'Anton', sans-serif", fontSize: "1.3rem", fontStyle: "italic", letterSpacing: "0.04em" } },
];

const whyChoose = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#7CFC89" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" />
      </svg>
    ),
    title: "Top Brands & Authentic",
    desc: "Every product is 100% authentic, sourced directly from Nike, Adidas, Puma, Under Armour and more.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#7CFC89" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="3" width="15" height="13" /><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
    title: "Fast Shipping",
    desc: "Express delivery on all orders. Free shipping on orders over £50 across the UK.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#7CFC89" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="23 4 23 10 17 10" /><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
      </svg>
    ),
    title: "Easy Returns",
    desc: "30-day hassle-free returns on all products. No questions asked.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#7CFC89" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.18l3-.06a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.93a16 16 0 0 0 6.1 6.1l1.88-1.88a2 2 0 0 1 2.1-.45c.907.34 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
    title: "24/7 Support",
    desc: "Our expert team is always here to help with sizing, orders and product advice.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#7CFC89" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
    title: "Exclusive Deals",
    desc: "Members-only discounts, early sale access and VIP rewards on every purchase.",
  },
];

export default function HomePage({ navigate, onProductClick, onAddToCart }: Props) {
  const [activeBrandFilter, setActiveBrandFilter] = useState("All");
  const [activeHeroTab, setActiveHeroTab] = useState("Shoes");
  const [heroBannerIdx, setHeroBannerIdx] = useState(0);
  const heroTabs = ["Shoes", "Jerseys", "Accessories"];
  const brandFilters = ["All", "Nike", "Adidas", "Puma", "Under Armour", "Reebok"];

  const brandsReveal = useScrollReveal();
  const featuredReveal = useScrollReveal();
  const sportsReveal = useScrollReveal();
  const dealsReveal = useScrollReveal();
  const whyReveal = useScrollReveal();
  const newArrivalsReveal = useScrollReveal();
  const carouselRef = useRef<HTMLDivElement>(null);

  const heroBanners = [
    {
      bg: "https://images.unsplash.com/photo-1711598850173-0b0a0f69b4f4?w=1400&h=600&fit=crop&auto=format",
      tag: "Women's Collection",
      headline: "MOVE WITHOUT\nLIMITS.",
      cta: "Shop Women",
      page: "women" as Page,
      overlay: "rgba(0,10,5,0.55)",
    },
    {
      bg: "https://images.unsplash.com/photo-1679391029864-d46f366a456b?w=1400&h=600&fit=crop&auto=format",
      tag: "New Season",
      headline: "ALL SPORTS.\nONE DESTINATION.",
      cta: "Explore Now",
      page: "sports" as Page,
      overlay: "rgba(0,5,0,0.5)",
    },
    {
      bg: "https://images.unsplash.com/photo-1656880058461-9d2d09d5ca6d?w=1400&h=600&fit=crop&auto=format",
      tag: "Men's 2024",
      headline: "GEAR UP.\nPLAY STRONG.",
      cta: "Shop Men",
      page: "men" as Page,
      overlay: "rgba(0,0,0,0.55)",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => setHeroBannerIdx((i) => (i + 1) % heroBanners.length), 5000);
    return () => clearInterval(timer);
  }, []);

  const filteredFeatured =
    activeBrandFilter === "All"
      ? featuredProducts
      : featuredProducts.filter((p) => p.brand === activeBrandFilter);

  return (
    <div className="animate-page-in" style={{ background: "#000" }}>
      {/* ── HERO SECTION ── */}
      <section
        style={{
          position: "relative",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        {/* BG */}
        <div style={{ position: "absolute", inset: 0 }}>
          <img
            src={heroBG}
            alt="SportFusion hero stadium"
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 40%" }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.15) 35%, rgba(0,0,0,0.7) 80%, rgba(0,0,0,0.92) 100%)",
            }}
          />
        </div>

        {/* Hero content */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            width: "100%",
            maxWidth: 1200,
            margin: "0 auto",
            padding: "80px 32px 0",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          {/* Headline */}
          <h1
            style={{
              fontFamily: "'Anton', sans-serif",
              fontSize: "clamp(2.4rem, 6vw, 5.5rem)",
              lineHeight: 1,
              letterSpacing: "0.01em",
              margin: "0 0 20px",
            }}
          >
            <span style={{ color: "#fff" }}>FUEL YOUR GAME.</span>
            <br />
            <span style={{ color: "#7CFC89", textShadow: "0 0 40px rgba(124,252,137,0.4)" }}>
              OWN THE BRAND.
            </span>
          </h1>

          {/* Search bar */}
          <form
            onSubmit={(e) => { e.preventDefault(); navigate("listing"); }}
            style={{
              display: "flex",
              width: "100%",
              maxWidth: 580,
              marginBottom: 36,
              borderRadius: 8,
              overflow: "hidden",
              boxShadow: "0 0 40px rgba(0,0,0,0.6)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", flex: 1, background: "rgba(255,255,255,0.92)", padding: "0 16px" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
              </svg>
              <input
                type="text"
                placeholder="Search for your favourite sportswear..."
                style={{ flex: 1, border: "none", background: "transparent", padding: "15px 12px", fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.9rem", color: "#111", outline: "none" }}
              />
            </div>
            <button
              type="submit"
              style={{ background: "linear-gradient(135deg, #35943D, #254A2B)", border: "none", padding: "0 28px", color: "#fff", fontFamily: "'Kantumruy Pro', sans-serif", fontWeight: 700, fontSize: "0.95rem", cursor: "pointer", letterSpacing: "0.04em", whiteSpace: "nowrap" }}
            >
              Search
            </button>
          </form>

          {/* ── FIVE BRAND BLOCKS in one horizontal row ── */}
          {/* Each block: logo on top, product image below — all five side-by-side */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "flex-end",
              gap: "clamp(12px, 3vw, 40px)",
              width: "100%",
              marginBottom: 28,
            }}
          >
            {/* ── NIKE ── */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1, minWidth: 0 }}>
              <img
                src={nikeLogo}
                alt="Nike"
                style={{ height: "clamp(20px, 2.5vw, 34px)", objectFit: "contain", filter: "brightness(0) invert(1)", opacity: 0.9, marginBottom: "clamp(8px, 1.5vw, 16px)" }}
              />
              <img
                src={nikeShoe}
                alt="Nike Hero shoe"
                style={{ width: "100%", maxHeight: "clamp(130px, 18vw, 240px)", objectFit: "contain", filter: "drop-shadow(0 16px 32px rgba(0,0,0,0.85))", transition: "transform 0.3s ease" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "scale(1.06) translateY(-6px)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = "none"; }}
              />
            </div>

            {/* ── ADIDAS ── */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1, minWidth: 0 }}>
              <img
                src={adidasLogo}
                alt="Adidas"
                style={{ height: "clamp(20px, 2.5vw, 34px)", objectFit: "contain", filter: "brightness(0) invert(1)", opacity: 0.9, marginBottom: "clamp(8px, 1.5vw, 16px)" }}
              />
              <img
                src={adidasShoe}
                alt="Adidas Hero shoe"
                style={{ width: "100%", maxHeight: "clamp(130px, 18vw, 240px)", objectFit: "contain", filter: "drop-shadow(0 16px 32px rgba(0,0,0,0.85))", transition: "transform 0.3s ease" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "scale(1.06) translateY(-6px)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = "none"; }}
              />
            </div>

            {/* ── PUMA ── */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1, minWidth: 0 }}>
              <img
                src={pumaLogo}
                alt="Puma"
                style={{ height: "clamp(20px, 2.5vw, 34px)", objectFit: "contain", filter: "brightness(0) invert(1)", opacity: 0.9, marginBottom: "clamp(8px, 1.5vw, 16px)" }}
              />
              <img
                src={pumaShirt}
                alt="Puma Hero T-shirt"
                style={{ width: "100%", maxHeight: "clamp(130px, 18vw, 240px)", objectFit: "contain", filter: "drop-shadow(0 16px 32px rgba(0,0,0,0.85))", transition: "transform 0.3s ease" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "scale(1.06) translateY(-6px)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = "none"; }}
              />
            </div>

            {/* ── UNDER ARMOUR ── */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1, minWidth: 0 }}>
              <img
                src={uaLogo}
                alt="Under Armour"
                style={{ height: "clamp(20px, 2.5vw, 34px)", objectFit: "contain", filter: "brightness(0) invert(1)", opacity: 0.9, marginBottom: "clamp(8px, 1.5vw, 16px)" }}
              />
              <img
                src={uaShirt}
                alt="Under Armour Hero T-shirt"
                style={{ width: "100%", maxHeight: "clamp(130px, 18vw, 240px)", objectFit: "contain", filter: "drop-shadow(0 16px 32px rgba(0,0,0,0.85))", transition: "transform 0.3s ease" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "scale(1.06) translateY(-6px)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = "none"; }}
              />
            </div>

            {/* ── REEBOK ── */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1, minWidth: 0 }}>
              <img
                src={reebokLogo}
                alt="Reebok"
                style={{ height: "clamp(20px, 2.5vw, 34px)", objectFit: "contain", filter: "brightness(0) invert(1)", opacity: 0.9, marginBottom: "clamp(8px, 1.5vw, 16px)" }}
              />
              <img
                src={reebokShoe}
                alt="Reebok Hero shoe"
                style={{ width: "100%", maxHeight: "clamp(130px, 18vw, 240px)", objectFit: "contain", filter: "drop-shadow(0 16px 32px rgba(0,0,0,0.85))", transition: "transform 0.3s ease" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "scale(1.06) translateY(-6px)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = "none"; }}
              />
            </div>
          </div>

          {/* Explore tagline */}
          <p style={{ fontFamily: "'Crimson Text', serif", fontSize: "1.1rem", color: "rgba(255,255,255,0.75)", fontStyle: "italic", marginBottom: 14 }}>
            Explore the Best in Sportswear
          </p>

          {/* Category tabs */}
          <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 24 }}>
            {heroTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveHeroTab(tab)}
                style={{
                  padding: "8px 24px",
                  borderRadius: 6,
                  border: activeHeroTab === tab ? "1px solid transparent" : "1px solid rgba(255,255,255,0.25)",
                  background: activeHeroTab === tab ? "linear-gradient(135deg, #35943D, #254A2B)" : "rgba(0,0,0,0.4)",
                  color: "#fff",
                  fontFamily: "'Kantumruy Pro', sans-serif",
                  fontWeight: 500,
                  fontSize: "0.85rem",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* CTA row */}
          <div style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap", marginBottom: 32 }}>
            <button
              onClick={() => navigate("listing")}
              style={{ background: "linear-gradient(135deg, #35943D, #254A2B)", border: "none", borderRadius: 6, padding: "13px 30px", color: "#fff", fontFamily: "'Kantumruy Pro', sans-serif", fontWeight: 700, fontSize: "0.92rem", cursor: "pointer", transition: "all 0.2s", letterSpacing: "0.04em" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 6px 24px rgba(53,148,61,0.4)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = "none"; (e.currentTarget as HTMLElement).style.boxShadow = "none"; }}
            >
              Shop All Brands
            </button>
            <button
              onClick={() => navigate("sale")}
              style={{ background: "transparent", border: "2px solid rgba(124,252,137,0.7)", borderRadius: 6, padding: "13px 30px", color: "#7CFC89", fontFamily: "'Kantumruy Pro', sans-serif", fontWeight: 700, fontSize: "0.92rem", cursor: "pointer", transition: "all 0.2s", letterSpacing: "0.04em" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#7CFC89"; (e.currentTarget as HTMLElement).style.color = "#000"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.color = "#7CFC89"; }}
            >
              View Sale →
            </button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          style={{
            position: "absolute",
            bottom: 24,
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 6,
            opacity: 0.5,
          }}
        >
          <span style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.65rem", letterSpacing: "0.2em", color: "#fff" }}>
            SCROLL
          </span>
          <div style={{ width: 1, height: 32, background: "linear-gradient(#7CFC89, transparent)" }} />
        </div>
      </section>

      {/* ── TAGLINE BAND ── */}
      <div
        style={{
          background: "linear-gradient(90deg, #254A2B 0%, #35943D 50%, #254A2B 100%)",
          padding: "18px 24px",
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontFamily: "'Anton', sans-serif",
            fontSize: "clamp(1.2rem, 3vw, 1.8rem)",
            letterSpacing: "0.12em",
            color: "#fff",
          }}
        >
          ONE FUSION, ENDLESS MOTION.{" "}
          <span style={{ color: "#C4F2B6", fontSize: "0.7em", letterSpacing: "0.08em", fontFamily: "'Kantumruy Pro', sans-serif", fontWeight: 400, fontStyle: "italic" }}>
            All Your Favourite Brands In One Place
          </span>
        </p>
      </div>

      {/* ── TOP BRANDS ROW ── */}
      <section ref={brandsReveal.ref} style={{ padding: "60px 24px 48px", opacity: brandsReveal.revealed ? 1 : 0, transform: brandsReveal.revealed ? "none" : "translateY(32px)", transition: "opacity 0.6s ease, transform 0.6s ease" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 32 }}>
            <div>
              <p style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.72rem", letterSpacing: "0.2em", color: "#7CFC89", textTransform: "uppercase", marginBottom: 6 }}>
                Trusted Partners
              </p>
              <h2
                style={{
                  fontFamily: "'Anton', sans-serif",
                  fontSize: "clamp(1.8rem, 4vw, 2.6rem)",
                  color: "#fff",
                  letterSpacing: "0.02em",
                }}
              >
                TOP BRANDS
              </h2>
            </div>
            <button
              onClick={() => navigate("brands")}
              style={{
                background: "none",
                border: "1px solid rgba(53,148,61,0.4)",
                borderRadius: 4,
                padding: "8px 20px",
                color: "#7CFC89",
                fontFamily: "'Kantumruy Pro', sans-serif",
                fontSize: "0.82rem",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#35943D"; (e.currentTarget as HTMLElement).style.color = "#fff"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "none"; (e.currentTarget as HTMLElement).style.color = "#7CFC89"; }}
            >
              All Brands →
            </button>
          </div>

          {/* Marquee */}
          <div style={{ overflow: "hidden", padding: "8px 0", position: "relative" }}>
            <div
              style={{
                display: "flex",
                gap: 0,
                width: "max-content",
                animation: "marquee 24s linear infinite",
              }}
              className="marquee-track"
            >
              {[...brands, ...brands].map((b, i) => (
                <button
                  key={`${b.id}-${i}`}
                  onClick={() => navigate("brands")}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 6,
                    padding: "20px 48px",
                    borderRight: "1px solid rgba(255,255,255,0.06)",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    transition: "all 0.2s",
                    minWidth: 180,
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(53,148,61,0.08)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "none"; }}
                >
                  <span
                    style={{
                      fontFamily: "'Anton', sans-serif",
                      fontSize: "1.4rem",
                      color: "rgba(255,255,255,0.7)",
                      letterSpacing: "0.06em",
                      transition: "color 0.2s",
                    }}
                  >
                    {b.name.toUpperCase()}
                  </span>
                  <span style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.65rem", color: "rgba(255,255,255,0.3)", letterSpacing: "0.1em" }}>
                    {b.productCount} PRODUCTS
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ── */}
      <section ref={featuredReveal.ref} style={{ padding: "20px 24px 60px", opacity: featuredReveal.revealed ? 1 : 0, transform: featuredReveal.revealed ? "none" : "translateY(32px)", transition: "opacity 0.65s ease 0.1s, transform 0.65s ease 0.1s" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
            <div>
              <p style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.72rem", letterSpacing: "0.2em", color: "#7CFC89", textTransform: "uppercase", marginBottom: 6 }}>
                Hand-Picked For You
              </p>
              <h2
                style={{
                  fontFamily: "'Anton', sans-serif",
                  fontSize: "clamp(1.8rem, 4vw, 2.6rem)",
                  color: "#fff",
                  letterSpacing: "0.02em",
                }}
              >
                FEATURED PRODUCTS
              </h2>
            </div>
            <button
              onClick={() => navigate("listing")}
              style={{
                background: "none",
                border: "1px solid rgba(53,148,61,0.4)",
                borderRadius: 4,
                padding: "8px 20px",
                color: "#7CFC89",
                fontFamily: "'Kantumruy Pro', sans-serif",
                fontSize: "0.82rem",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#35943D"; (e.currentTarget as HTMLElement).style.color = "#fff"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "none"; (e.currentTarget as HTMLElement).style.color = "#7CFC89"; }}
            >
              View All →
            </button>
          </div>

          {/* Brand filter tabs */}
          <div style={{ display: "flex", gap: 8, marginBottom: 28, overflowX: "auto", paddingBottom: 4 }}>
            {brandFilters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveBrandFilter(f)}
                style={{
                  padding: "7px 20px",
                  borderRadius: 4,
                  border: activeBrandFilter === f ? "1px solid #35943D" : "1px solid rgba(255,255,255,0.12)",
                  background: activeBrandFilter === f ? "rgba(53,148,61,0.15)" : "transparent",
                  color: activeBrandFilter === f ? "#7CFC89" : "rgba(255,255,255,0.6)",
                  fontFamily: "'Kantumruy Pro', sans-serif",
                  fontWeight: activeBrandFilter === f ? 600 : 400,
                  fontSize: "0.82rem",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  transition: "all 0.2s",
                }}
              >
                {f}
              </button>
            ))}
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
              gap: 20,
            }}
          >
            {(filteredFeatured.length ? filteredFeatured : featuredProducts).map((product) => (
              <ProductCard key={product.id} product={product} onClick={onProductClick} onAddToCart={onAddToCart} />
            ))}
          </div>
        </div>
      </section>

      {/* ── SPORTS CATEGORIES ── */}
      <section
        ref={sportsReveal.ref}
        style={{
          padding: "60px 24px",
          background: "linear-gradient(180deg, #000 0%, #0d1a0d 50%, #000 100%)",
          opacity: sportsReveal.revealed ? 1 : 0,
          transform: sportsReveal.revealed ? "none" : "translateY(32px)",
          transition: "opacity 0.65s ease 0.05s, transform 0.65s ease 0.05s",
        }}
      >
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <p style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.72rem", letterSpacing: "0.2em", color: "#7CFC89", textTransform: "uppercase", marginBottom: 8 }}>
              Find Your Sport
            </p>
            <h2
              style={{
                fontFamily: "'Anton', sans-serif",
                fontSize: "clamp(2rem, 5vw, 3rem)",
                color: "#fff",
                letterSpacing: "0.02em",
              }}
            >
              SHOP BY SPORT
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
              gap: 16,
            }}
          >
            {sportCategories.map((sport) => (
              <button
                key={sport.id}
                onClick={() => navigate("sports")}
                style={{
                  position: "relative",
                  borderRadius: 10,
                  overflow: "hidden",
                  aspectRatio: "4/3",
                  border: "1px solid rgba(53,148,61,0.15)",
                  cursor: "pointer",
                  background: "#0a0a0a",
                  transition: "all 0.25s ease",
                  display: "block",
                  width: "100%",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "scale(1.03)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 32px rgba(53,148,61,0.3)";
                  (e.currentTarget as HTMLElement).style.borderColor = "#35943D";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "scale(1)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "none";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(53,148,61,0.15)";
                }}
              >
                <img
                  src={sport.image}
                  alt={sport.name}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(180deg, transparent 30%, rgba(0,0,0,0.85) 100%)",
                  }}
                />
                <div style={{ position: "absolute", bottom: 14, left: 0, right: 0, textAlign: "center" }}>
                  <div style={{ fontSize: "1.5rem", marginBottom: 4 }}>{sport.icon}</div>
                  <div
                    style={{
                      fontFamily: "'Anton', sans-serif",
                      fontSize: "1rem",
                      color: "#fff",
                      letterSpacing: "0.08em",
                    }}
                  >
                    {sport.name.toUpperCase()}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Kantumruy Pro', sans-serif",
                      fontSize: "0.65rem",
                      color: "#7CFC89",
                      letterSpacing: "0.1em",
                    }}
                  >
                    {sport.count} items
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROMO BANNER CAROUSEL ── */}
      <section style={{ padding: "0 24px 60px" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <div style={{ position: "relative", borderRadius: 12, overflow: "hidden" }}>
            <div
              style={{
                position: "relative",
                minHeight: 400,
                background: "#0a0a0a",
              }}
            >
              <img
                key={heroBannerIdx}
                src={heroBanners[heroBannerIdx].bg}
                alt="promo"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  position: "absolute",
                  inset: 0,
                  animation: "fadeIn 0.6s ease",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: heroBanners[heroBannerIdx].overlay,
                }}
              />
              <div
                style={{
                  position: "relative",
                  zIndex: 1,
                  padding: "80px 60px",
                  minHeight: 400,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                }}
              >
                <span
                  style={{
                    fontFamily: "'Kantumruy Pro', sans-serif",
                    fontSize: "0.72rem",
                    letterSpacing: "0.25em",
                    color: "#7CFC89",
                    textTransform: "uppercase",
                    marginBottom: 12,
                    display: "block",
                  }}
                >
                  {heroBanners[heroBannerIdx].tag}
                </span>
                <h2
                  style={{
                    fontFamily: "'Anton', sans-serif",
                    fontSize: "clamp(2.4rem, 6vw, 4.5rem)",
                    color: "#fff",
                    lineHeight: 1.05,
                    letterSpacing: "0.02em",
                    marginBottom: 28,
                    whiteSpace: "pre-line",
                  }}
                >
                  {heroBanners[heroBannerIdx].headline}
                </h2>
                <button
                  onClick={() => navigate(heroBanners[heroBannerIdx].page)}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    background: "linear-gradient(135deg, #35943D, #254A2B)",
                    border: "none",
                    borderRadius: 6,
                    padding: "14px 32px",
                    color: "#fff",
                    fontFamily: "'Kantumruy Pro', sans-serif",
                    fontWeight: 700,
                    fontSize: "0.95rem",
                    cursor: "pointer",
                    width: "fit-content",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 24px rgba(53,148,61,0.4)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = "none"; (e.currentTarget as HTMLElement).style.boxShadow = "none"; }}
                >
                  {heroBanners[heroBannerIdx].cta} →
                </button>
              </div>
            </div>

            {/* Carousel controls */}
            <div style={{ position: "absolute", bottom: 20, right: 20, display: "flex", gap: 8, zIndex: 2 }}>
              <button
                onClick={() => setHeroBannerIdx((i) => (i - 1 + heroBanners.length) % heroBanners.length)}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  background: "rgba(0,0,0,0.6)",
                  border: "1px solid rgba(255,255,255,0.2)",
                  color: "#fff",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#35943D"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(0,0,0,0.6)"; }}
              >
                ‹
              </button>
              <button
                onClick={() => setHeroBannerIdx((i) => (i + 1) % heroBanners.length)}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  background: "rgba(0,0,0,0.6)",
                  border: "1px solid rgba(255,255,255,0.2)",
                  color: "#fff",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#35943D"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(0,0,0,0.6)"; }}
              >
                ›
              </button>
            </div>

            {/* Dots */}
            <div style={{ position: "absolute", bottom: 24, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 6, zIndex: 2 }}>
              {heroBanners.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setHeroBannerIdx(i)}
                  style={{
                    width: i === heroBannerIdx ? 24 : 6,
                    height: 6,
                    borderRadius: 3,
                    background: i === heroBannerIdx ? "#7CFC89" : "rgba(255,255,255,0.3)",
                    border: "none",
                    cursor: "pointer",
                    transition: "all 0.3s",
                    padding: 0,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── LATEST DEALS ── */}
      <section ref={dealsReveal.ref} style={{ padding: "20px 24px 60px", opacity: dealsReveal.revealed ? 1 : 0, transform: dealsReveal.revealed ? "none" : "translateY(32px)", transition: "opacity 0.65s ease, transform 0.65s ease" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 28 }}>
            <div>
              <p style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.72rem", letterSpacing: "0.2em", color: "#7CFC89", textTransform: "uppercase", marginBottom: 6 }}>
                Limited Time Only
              </p>
              <h2
                style={{
                  fontFamily: "'Anton', sans-serif",
                  fontSize: "clamp(1.8rem, 4vw, 2.6rem)",
                  color: "#fff",
                  letterSpacing: "0.02em",
                }}
              >
                LATEST DEALS
              </h2>
            </div>
            <button
              onClick={() => navigate("sale")}
              style={{
                background: "none",
                border: "1px solid rgba(53,148,61,0.4)",
                borderRadius: 4,
                padding: "8px 20px",
                color: "#7CFC89",
                fontFamily: "'Kantumruy Pro', sans-serif",
                fontSize: "0.82rem",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#35943D"; (e.currentTarget as HTMLElement).style.color = "#fff"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "none"; (e.currentTarget as HTMLElement).style.color = "#7CFC89"; }}
            >
              All Deals →
            </button>
          </div>

          {/* Promo tiles */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 16,
              marginBottom: 32,
            }}
            className="grid-cols-1 sm:grid-cols-3"
          >
            {[
              { label: "SUMMER SALE", sub: "UP TO 50% OFF", bg: "linear-gradient(135deg, #35943D 0%, #1a4a20 100%)", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=200&fit=crop&auto=format" },
              { label: "CLEARANCE EVENT", sub: "SELECTED ITEMS", bg: "linear-gradient(135deg, #254A2B 0%, #0d1a0d 100%)", img: "https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=300&h=200&fit=crop&auto=format" },
              { label: "BUY 1 GET 1 FREE", sub: "ON ALL APPAREL", bg: "linear-gradient(135deg, #1a6b20 0%, #0d300f 100%)", img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=200&fit=crop&auto=format" },
            ].map((tile) => (
              <button
                key={tile.label}
                onClick={() => navigate("sale")}
                style={{
                  position: "relative",
                  borderRadius: 10,
                  overflow: "hidden",
                  padding: "28px 20px",
                  background: tile.bg,
                  border: "1px solid rgba(124,252,137,0.15)",
                  cursor: "pointer",
                  textAlign: "left",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 10px 32px rgba(53,148,61,0.3)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = "none"; (e.currentTarget as HTMLElement).style.boxShadow = "none"; }}
              >
                <img src={tile.img} alt="" style={{ position: "absolute", right: 0, top: 0, height: "100%", width: "45%", objectFit: "cover", opacity: 0.2 }} />
                <div style={{ position: "relative", zIndex: 1 }}>
                  <div
                    style={{
                      fontFamily: "'Anton', sans-serif",
                      fontSize: "1.2rem",
                      color: "#fff",
                      letterSpacing: "0.06em",
                      marginBottom: 4,
                    }}
                  >
                    {tile.label}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Kantumruy Pro', sans-serif",
                      fontSize: "0.8rem",
                      color: "#C4F2B6",
                      letterSpacing: "0.08em",
                    }}
                  >
                    {tile.sub}
                  </div>
                  <div
                    style={{
                      marginTop: 12,
                      fontFamily: "'Kantumruy Pro', sans-serif",
                      fontSize: "0.75rem",
                      color: "rgba(255,255,255,0.6)",
                      textDecoration: "underline",
                    }}
                  >
                    Shop Now →
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Sale products grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
              gap: 16,
            }}
          >
            {saleProducts.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} onClick={onProductClick} onAddToCart={onAddToCart} />
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE SPORTFUSION ── */}
      <section
        ref={whyReveal.ref}
        style={{
          padding: "60px 24px 80px",
          background: "linear-gradient(180deg, #000 0%, #060e06 50%, #000 100%)",
          borderTop: "1px solid rgba(53,148,61,0.15)",
          borderBottom: "1px solid rgba(53,148,61,0.15)",
          opacity: whyReveal.revealed ? 1 : 0,
          transform: whyReveal.revealed ? "none" : "translateY(32px)",
          transition: "opacity 0.7s ease, transform 0.7s ease",
        }}
      >
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <p style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.72rem", letterSpacing: "0.2em", color: "#7CFC89", textTransform: "uppercase", marginBottom: 8 }}>
              The SportFusion Advantage
            </p>
            <h2
              style={{
                fontFamily: "'Anton', sans-serif",
                fontSize: "clamp(2rem, 5vw, 3rem)",
                color: "#fff",
                letterSpacing: "0.04em",
              }}
            >
              WHY CHOOSE{" "}
              <span style={{ color: "#7CFC89", textShadow: "0 0 24px rgba(124,252,137,0.3)" }}>SPORTFUSION?</span>
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: 24,
            }}
          >
            {whyChoose.map((item) => (
              <div
                key={item.title}
                style={{
                  padding: "28px 20px",
                  border: "1px solid rgba(53,148,61,0.15)",
                  borderRadius: 10,
                  background: "rgba(255,255,255,0.02)",
                  textAlign: "center",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(124,252,137,0.4)";
                  (e.currentTarget as HTMLElement).style.background = "rgba(53,148,61,0.06)";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(53,148,61,0.15)";
                  (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.02)";
                  (e.currentTarget as HTMLElement).style.transform = "none";
                }}
              >
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: "50%",
                    background: "rgba(53,148,61,0.12)",
                    border: "1px solid rgba(124,252,137,0.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 16px",
                  }}
                >
                  {item.icon}
                </div>
                <h3
                  style={{
                    fontFamily: "'Anton', sans-serif",
                    fontSize: "0.95rem",
                    color: "#fff",
                    letterSpacing: "0.06em",
                    marginBottom: 10,
                  }}
                >
                  {item.title.toUpperCase()}
                </h3>
                <p
                  style={{
                    fontFamily: "'Kantumruy Pro', sans-serif",
                    fontSize: "0.82rem",
                    color: "rgba(255,255,255,0.5)",
                    lineHeight: 1.6,
                  }}
                >
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── NEW ARRIVALS BAND ── */}
      <section ref={newArrivalsReveal.ref} style={{ padding: "60px 24px", opacity: newArrivalsReveal.revealed ? 1 : 0, transform: newArrivalsReveal.revealed ? "none" : "translateY(32px)", transition: "opacity 0.65s ease, transform 0.65s ease" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 28 }}>
            <div>
              <p style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.72rem", letterSpacing: "0.2em", color: "#7CFC89", textTransform: "uppercase", marginBottom: 6 }}>
                Just Dropped
              </p>
              <h2
                style={{
                  fontFamily: "'Anton', sans-serif",
                  fontSize: "clamp(1.8rem, 4vw, 2.6rem)",
                  color: "#fff",
                  letterSpacing: "0.02em",
                }}
              >
                NEW ARRIVALS
              </h2>
            </div>
            <button
              onClick={() => navigate("listing")}
              style={{
                background: "none",
                border: "1px solid rgba(53,148,61,0.4)",
                borderRadius: 4,
                padding: "8px 20px",
                color: "#7CFC89",
                fontFamily: "'Kantumruy Pro', sans-serif",
                fontSize: "0.82rem",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#35943D"; (e.currentTarget as HTMLElement).style.color = "#fff"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "none"; (e.currentTarget as HTMLElement).style.color = "#7CFC89"; }}
            >
              See All New →
            </button>
          </div>

          <div
            ref={carouselRef}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
              gap: 20,
            }}
          >
            {products.filter((p) => p.isNew).slice(0, 6).map((product) => (
              <ProductCard key={product.id} product={product} onClick={onProductClick} onAddToCart={onAddToCart} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
