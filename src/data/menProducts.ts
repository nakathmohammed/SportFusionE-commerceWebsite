import type { Product } from "./products";

const U = (id: string, w = 500, h = 500) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&auto=format`;

// Photo ID pools by visual type
const RUN_SHOE  = ["1542291026-7eec264c27ff", "1491553895911-0055eca6402d", "1600185365926-3a2ce3cdb9eb", "1597892657493-6847b9640bac"];
const BBALL     = ["1552346989-a12d1e7e4a80", "1546519638-68e109498ffc"];
const COURT     = ["1631542245680-3bc3aeb813be", "1535131323-2aeeb7d6ad28"];
const APPAREL   = ["1556906781-9787236e95a8", "1521572163474-6864f9cf17ab", "1506629082153-d8ca6e90f6f8", "1475180359-9744bc4b69dc"];
const ACCESSORY = ["1575537682-9203bf285970", "1523275-915f-42b1-8652-f28e7a9a7e6e", "1546519638-68e109498ffc"];

const r = (arr: string[], i: number) => U(arr[i % arr.length]);

// IDs starting at 200 to avoid conflicts with products.ts (which goes to 103)
export const menProducts: Product[] = [
  // ── RUNNING · SHOES ────────────────────────────────────────────
  {
    id: 200, name: "UA HOVR Machina 3", brand: "Under Armour", price: 139.99,
    category: "Shoes", gender: "men", sport: "Running", image: r(RUN_SHOE, 0),
    isNew: true, rating: 4.6, reviews: 187,
    colors: ["#1976D2", "#000000", "#FFFFFF"], sizes: ["7","8","9","10","11","12"],
    description: "UA HOVR technology with MapMyRun connectivity. Real-time form coaching for serious runners.",
  },
  {
    id: 201, name: "NB Fresh Foam X 1080v13", brand: "New Balance", price: 169.99,
    originalPrice: 199.99, category: "Shoes", gender: "men", sport: "Running", image: r(RUN_SHOE, 1),
    isSale: true, salePercent: 15, rating: 4.7, reviews: 241,
    colors: ["#E3000B", "#FFFFFF", "#000000"], sizes: ["7","8","9","10","11","12"],
    description: "Fresh Foam X midsole for plush, cushioned long-run comfort. A maximum-cushion workhorse.",
  },
  {
    id: 202, name: "Reebok Floatride Energy 5", brand: "Reebok", price: 99.99,
    category: "Shoes", gender: "men", sport: "Running", image: r(RUN_SHOE, 2),
    rating: 4.4, reviews: 132, colors: ["#CC0000", "#FFFFFF"], sizes: ["8","9","10","11","12"],
    description: "Floatride Energy foam delivers a lightweight, fast ride for tempo runs and race day.",
  },
  {
    id: 203, name: "Puma Deviate NITRO 2", brand: "Puma", price: 149.99,
    category: "Shoes", gender: "men", sport: "Running", image: r(RUN_SHOE, 3),
    isNew: true, rating: 4.6, reviews: 156, colors: ["#E31837", "#000000"], sizes: ["7","8","9","10","11"],
    description: "PWRPLATE carbon-infused propulsion plate inside NITRO foam for elite race-day energy return.",
  },
  {
    id: 204, name: "Adidas Adizero Boston 12", brand: "Adidas", price: 139.99,
    originalPrice: 159.99, category: "Shoes", gender: "men", sport: "Running", image: r(RUN_SHOE, 0),
    isSale: true, salePercent: 13, rating: 4.5, reviews: 198,
    colors: ["#FFFFFF", "#000000", "#FFD700"], sizes: ["7","8","9","10","11","12"],
    description: "LIGHTSTRIKE PRO midsole and Continental rubber outsole for fast, durable training miles.",
  },
  {
    id: 205, name: "Nike Pegasus 41", brand: "Nike", price: 134.99,
    category: "Shoes", gender: "men", sport: "Running", image: r(RUN_SHOE, 1),
    isNew: true, rating: 4.8, reviews: 312, colors: ["#FF6B35", "#000000", "#FFFFFF"], sizes: ["7","8","9","10","11","12"],
    description: "ReactX foam with Air Zoom unit for a springy, energised feeling mile after mile.",
  },

  // ── BASKETBALL · SHOES ────────────────────────────────────────
  {
    id: 210, name: "Nike LeBron 21", brand: "Nike", price: 199.99,
    category: "Shoes", gender: "men", sport: "Basketball", image: r(BBALL, 0),
    isNew: true, rating: 4.9, reviews: 421, colors: ["#6B0000", "#FFD700", "#000000"], sizes: ["8","9","10","11","12"],
    description: "Air Zoom cushioning with encapsulated heel unit. Supports LeBron-level performance on the court.",
    featured: true,
  },
  {
    id: 211, name: "Adidas Harden Vol. 8", brand: "Adidas", price: 154.99,
    category: "Shoes", gender: "men", sport: "Basketball", image: r(BBALL, 1),
    rating: 4.6, reviews: 203, colors: ["#000000", "#E31837"], sizes: ["8","9","10","11","12"],
    description: "BOUNCE Pro cushioning with ankle support strap. Designed with James Harden for explosive guards.",
  },
  {
    id: 212, name: "Puma Stewie 3", brand: "Puma", price: 129.99,
    originalPrice: 149.99, category: "Shoes", gender: "men", sport: "Basketball", image: r(BBALL, 0),
    isSale: true, salePercent: 13, rating: 4.4, reviews: 167,
    colors: ["#E31837", "#FFFFFF"], sizes: ["7","8","9","10","11","12"],
    description: "NITROCELL cushioning platform with wide forefoot for stability in the paint.",
  },
  {
    id: 213, name: "Reebok BB 4000 II Mid", brand: "Reebok", price: 89.99,
    category: "Shoes", gender: "men", sport: "Basketball", image: r(BBALL, 1),
    rating: 4.3, reviews: 112, colors: ["#FFFFFF", "#CC0000", "#000000"], sizes: ["8","9","10","11","12"],
    description: "Classic mid-cut basketball silhouette with modern cushioning. On-court style icon.",
  },
  {
    id: 214, name: "NB TWO WXY v4", brand: "New Balance", price: 149.99,
    category: "Shoes", gender: "men", sport: "Basketball", image: r(BBALL, 0),
    isNew: true, rating: 4.7, reviews: 178, colors: ["#E3000B", "#000000"], sizes: ["8","9","10","11","12"],
    description: "FuelCell cushioning with herringbone outsole pattern. Lightweight and reactive on court.",
  },

  // ── GOLF · SHOES ──────────────────────────────────────────────
  {
    id: 220, name: "Nike Air Max 270 Golf", brand: "Nike", price: 159.99,
    category: "Shoes", gender: "men", sport: "Golf", image: r(COURT, 0),
    rating: 4.5, reviews: 134, colors: ["#FFFFFF", "#000000", "#336600"], sizes: ["7","8","9","10","11","12"],
    description: "Air Max cushioning meets golf-specific traction. Comfort for 18 holes without sacrificing stability.",
  },
  {
    id: 221, name: "Adidas CodeChaos 24", brand: "Adidas", price: 144.99,
    originalPrice: 169.99, category: "Shoes", gender: "men", sport: "Golf", image: r(COURT, 1),
    isSale: true, salePercent: 14, rating: 4.6, reviews: 156,
    colors: ["#FFFFFF", "#336600"], sizes: ["7","8","9","10","11","12"],
    description: "Lightmotion EVA midsole with Twist Grip outsole for natural rotational movement through your swing.",
  },
  {
    id: 222, name: "Puma Ignite Fasten8 Pro", brand: "Puma", price: 134.99,
    category: "Shoes", gender: "men", sport: "Golf", image: r(COURT, 0),
    rating: 4.4, reviews: 98, colors: ["#000000", "#E31837"], sizes: ["8","9","10","11","12"],
    description: "IGNITE foam midsole with PWRTAPE fasten system. Secure lockdown for the full swing.",
  },
  {
    id: 223, name: "UA HOVR Drive 2", brand: "Under Armour", price: 129.99,
    category: "Shoes", gender: "men", sport: "Golf", image: r(COURT, 1),
    rating: 4.5, reviews: 112, colors: ["#1976D2", "#FFFFFF"], sizes: ["7","8","9","10","11","12"],
    description: "UA HOVR cushioning with waterproof SpeedForm upper. Premium walking comfort over 18 holes.",
  },
  {
    id: 224, name: "NB Fresh Foam LinksSL", brand: "New Balance", price: 139.99,
    category: "Shoes", gender: "men", sport: "Golf", image: r(COURT, 0),
    rating: 4.6, reviews: 87, colors: ["#E3000B", "#FFFFFF", "#000000"], sizes: ["7","8","9","10","11","12"],
    description: "Fresh Foam midsole with spikeless outsole for versatile on and off-course wear.",
  },
  {
    id: 225, name: "Reebok Crossfit Speed TR Golf", brand: "Reebok", price: 109.99,
    originalPrice: 129.99, category: "Shoes", gender: "men", sport: "Golf", image: r(COURT, 1),
    isSale: true, salePercent: 15, rating: 4.2, reviews: 76,
    colors: ["#CC0000", "#FFFFFF"], sizes: ["8","9","10","11","12"],
    description: "Versatile crosstraining-inspired golf shoe with lateral stability for consistent swings.",
  },

  // ── TENNIS · SHOES ───────────────────────────────────────────
  {
    id: 230, name: "Nike Court Air Zoom Vapor 11", brand: "Nike", price: 149.99,
    category: "Shoes", gender: "men", sport: "Tennis", image: r(COURT, 0),
    isNew: true, rating: 4.7, reviews: 223, colors: ["#FF6B35", "#FFFFFF", "#000000"], sizes: ["7","8","9","10","11","12"],
    description: "Air Zoom technology with herringbone outsole. The preferred shoe of ATP clay and hard court pros.",
    featured: true,
  },
  {
    id: 231, name: "Adidas Barricade 13", brand: "Adidas", price: 139.99,
    category: "Shoes", gender: "men", sport: "Tennis", image: r(COURT, 1),
    rating: 4.6, reviews: 189, colors: ["#FFFFFF", "#000000"], sizes: ["7","8","9","10","11","12"],
    description: "Adituff toe reinforcement with GEOFIT collar foam. Built for baseline players who drag their feet.",
  },
  {
    id: 232, name: "Puma Slam Shield", brand: "Puma", price: 99.99,
    originalPrice: 119.99, category: "Shoes", gender: "men", sport: "Tennis", image: r(COURT, 0),
    isSale: true, salePercent: 16, rating: 4.3, reviews: 134,
    colors: ["#E31837", "#FFFFFF", "#000000"], sizes: ["8","9","10","11","12"],
    description: "PROFOAM cushioning with herringbone pattern. Durable hard court performance at great value.",
  },
  {
    id: 233, name: "UA Charged Impulse 3", brand: "Under Armour", price: 119.99,
    category: "Shoes", gender: "men", sport: "Tennis", image: r(COURT, 1),
    rating: 4.4, reviews: 98, colors: ["#1976D2", "#000000"], sizes: ["7","8","9","10","11","12"],
    description: "Charged cushioning midsole with solid rubber outsole for responsive lateral movement.",
  },
  {
    id: 234, name: "NB 996v5 Hard Court", brand: "New Balance", price: 124.99,
    category: "Shoes", gender: "men", sport: "Tennis", image: r(COURT, 0),
    isNew: true, rating: 4.5, reviews: 143,
    colors: ["#E3000B", "#FFFFFF"], sizes: ["7","8","9","10","11","12"],
    description: "Revlite midsole with NDurance outsole compound. Lightweight cushioning for all-court players.",
  },

  // ── BASEBALL · SHOES ─────────────────────────────────────────
  {
    id: 240, name: "Nike Force Zoom Trout 9", brand: "Nike", price: 119.99,
    category: "Shoes", gender: "men", sport: "Baseball", image: r(RUN_SHOE, 3),
    isNew: true, rating: 4.7, reviews: 178, colors: ["#000000", "#E31837"], sizes: ["8","9","10","11","12"],
    description: "Zoom Air cushioning with engineered mesh upper. Mike Trout's signature cleat for fielders.",
  },
  {
    id: 241, name: "Adidas Icon 8 Cleats", brand: "Adidas", price: 109.99,
    originalPrice: 129.99, category: "Shoes", gender: "men", sport: "Baseball", image: r(RUN_SHOE, 0),
    isSale: true, salePercent: 15, rating: 4.5, reviews: 134,
    colors: ["#FFFFFF", "#000000"], sizes: ["8","9","10","11","12"],
    description: "BOUNCE cushioning with TPU cleat plate. Lateral stability for quick turns in the infield.",
  },
  {
    id: 242, name: "UA Harper 7 Low", brand: "Under Armour", price: 124.99,
    category: "Shoes", gender: "men", sport: "Baseball", image: r(RUN_SHOE, 2),
    rating: 4.6, reviews: 156, colors: ["#1976D2", "#E31837", "#FFFFFF"], sizes: ["8","9","10","11","12"],
    description: "UA Micro G cushioning with Bryce Harper's signature cleat. Built for speed and grip.",
  },
  {
    id: 243, name: "Puma Future 7 Cleats", brand: "Puma", price: 99.99,
    category: "Shoes", gender: "men", sport: "Baseball", image: r(RUN_SHOE, 1),
    rating: 4.4, reviews: 112, colors: ["#E31837", "#000000"], sizes: ["7","8","9","10","11","12"],
    description: "NETFIT lacing system for personalised fit. Lightweight cleat for outfielders who need speed.",
  },
  {
    id: 244, name: "NB 3000v6 Metal Cleats", brand: "New Balance", price: 114.99,
    category: "Shoes", gender: "men", sport: "Baseball", image: r(RUN_SHOE, 3),
    isNew: true, rating: 4.5, reviews: 89, colors: ["#E3000B", "#FFFFFF"], sizes: ["8","9","10","11","12"],
    description: "REVlite foam with steel toe plate. Premier metal cleats for competitive diamond performance.",
  },
  {
    id: 245, name: "Reebok Vector Cleat", brand: "Reebok", price: 89.99,
    originalPrice: 109.99, category: "Shoes", gender: "men", sport: "Baseball", image: r(COURT, 1),
    isSale: true, salePercent: 18, rating: 4.2, reviews: 78,
    colors: ["#CC0000", "#FFFFFF", "#000000"], sizes: ["8","9","10","11","12"],
    description: "Classic baseball cleat construction with EVA midsole for all-day game comfort.",
  },

  // ── RUNNING · APPAREL ────────────────────────────────────────
  {
    id: 250, name: "Nike Dri-FIT Run Division", brand: "Nike", price: 54.99,
    category: "Apparel", gender: "men", sport: "Running", image: r(APPAREL, 0),
    isNew: true, rating: 4.6, reviews: 198, colors: ["#000000", "#7CFC89", "#FF6B35"], sizes: ["S","M","L","XL","XXL"],
    description: "Sweat-wicking Dri-FIT fabric with reflective details for low-light visibility on morning runs.",
  },
  {
    id: 251, name: "Adidas Own The Run Tee", brand: "Adidas", price: 39.99,
    originalPrice: 49.99, category: "Apparel", gender: "men", sport: "Running", image: r(APPAREL, 1),
    isSale: true, salePercent: 20, rating: 4.5, reviews: 167,
    colors: ["#FFFFFF", "#000000", "#1976D2"], sizes: ["S","M","L","XL","XXL"],
    description: "AEROREADY moisture management with slim fit construction. Light and breathable for fast training days.",
  },
  {
    id: 252, name: "Puma Run Favourite Tee", brand: "Puma", price: 34.99,
    category: "Apparel", gender: "men", sport: "Running", image: r(APPAREL, 2),
    rating: 4.4, reviews: 134, colors: ["#E31837", "#000000", "#FFFFFF"], sizes: ["S","M","L","XL"],
    description: "dryCELL moisture-wicking fabric in a relaxed fit. Perfect for easy run days and recovery.",
  },
  {
    id: 253, name: "UA Streaker Run Shirt", brand: "Under Armour", price: 44.99,
    category: "Apparel", gender: "men", sport: "Running", image: r(APPAREL, 3),
    rating: 4.5, reviews: 189, colors: ["#1976D2", "#000000", "#FFFFFF"], sizes: ["S","M","L","XL","XXL"],
    description: "UA ISO-CHILL technology actively cools skin and wicks sweat. Ultralight and barely-there feel.",
  },
  {
    id: 254, name: "NB Q Speed Jacquard Top", brand: "New Balance", price: 59.99,
    originalPrice: 69.99, category: "Apparel", gender: "men", sport: "Running", image: r(APPAREL, 0),
    isSale: true, salePercent: 14, rating: 4.6, reviews: 112,
    colors: ["#E3000B", "#FFFFFF"], sizes: ["S","M","L","XL","XXL"],
    description: "NB Dry fabric with jacquard structure for lightweight breathability. Designed for speed work.",
  },
  {
    id: 255, name: "Reebok Run Fast T-Shirt", brand: "Reebok", price: 32.99,
    category: "Apparel", gender: "men", sport: "Running", image: r(APPAREL, 1),
    rating: 4.3, reviews: 98, colors: ["#CC0000", "#FFFFFF", "#000000"], sizes: ["S","M","L","XL"],
    description: "Speedwick sweat management with ergonomic seam placement. No-chafe running performance.",
  },

  // ── BASKETBALL · APPAREL ─────────────────────────────────────
  {
    id: 260, name: "Nike DNA Basketball Jersey", brand: "Nike", price: 74.99,
    category: "Apparel", gender: "men", sport: "Basketball", image: r(APPAREL, 2),
    isNew: true, rating: 4.7, reviews: 234, colors: ["#E31837", "#1976D2", "#000000"], sizes: ["S","M","L","XL","XXL"],
    description: "Dri-FIT ADV fabric with sweat-activated ventilation. NBA-inspired design meets performance tech.",
    featured: true,
  },
  {
    id: 261, name: "Adidas Select Basketball Tee", brand: "Adidas", price: 44.99,
    category: "Apparel", gender: "men", sport: "Basketball", image: r(APPAREL, 3),
    rating: 4.5, reviews: 156, colors: ["#000000", "#FFFFFF", "#FFD700"], sizes: ["S","M","L","XL","XXL"],
    description: "AEROREADY fabric with mesh inserts for breathability during intense court sessions.",
  },
  {
    id: 262, name: "UA Baseline Curry Hoodie", brand: "Under Armour", price: 64.99,
    originalPrice: 79.99, category: "Apparel", gender: "men", sport: "Basketball", image: r(APPAREL, 0),
    isSale: true, salePercent: 19, rating: 4.6, reviews: 143,
    colors: ["#1976D2", "#000000"], sizes: ["S","M","L","XL","XXL"],
    description: "Armour Fleece with ColdGear lining. Pre-game warmup hoodie with Curry branding.",
  },
  {
    id: 263, name: "Puma Hoops Graphic Tee", brand: "Puma", price: 34.99,
    category: "Apparel", gender: "men", sport: "Basketball", image: r(APPAREL, 1),
    rating: 4.3, reviews: 112, colors: ["#E31837", "#000000", "#FFFFFF"], sizes: ["S","M","L","XL"],
    description: "Moisture-wicking jersey fabric with bold graphic print. Streetball style for on and off the court.",
  },
  {
    id: 264, name: "NB Hoops Warmup Jacket", brand: "New Balance", price: 84.99,
    category: "Apparel", gender: "men", sport: "Basketball", image: r(APPAREL, 2),
    isNew: true, rating: 4.5, reviews: 89, colors: ["#E3000B", "#000000"], sizes: ["S","M","L","XL","XXL"],
    description: "Full-zip warmup jacket with wicking interior. Classic team styling with NB performance.",
  },
  {
    id: 265, name: "Reebok Classic Hardwood Tee", brand: "Reebok", price: 29.99,
    originalPrice: 39.99, category: "Apparel", gender: "men", sport: "Basketball", image: r(APPAREL, 3),
    isSale: true, salePercent: 25, rating: 4.2, reviews: 87,
    colors: ["#CC0000", "#FFFFFF", "#000000"], sizes: ["S","M","L","XL"],
    description: "Soft cotton-blend retro basketball tee with Vector logo. Court-inspired casual wear.",
  },

  // ── GOLF · APPAREL ───────────────────────────────────────────
  {
    id: 270, name: "Nike Dri-FIT Tour Polo", brand: "Nike", price: 79.99,
    category: "Apparel", gender: "men", sport: "Golf", image: r(APPAREL, 0),
    isNew: true, rating: 4.8, reviews: 267, colors: ["#FFFFFF", "#000000", "#336600"], sizes: ["S","M","L","XL","XXL"],
    description: "Dri-FIT ADV fabric with stretchy woven texture. The official polo of Tiger Woods.",
    featured: true,
  },
  {
    id: 271, name: "Adidas Ultimate365 Polo", brand: "Adidas", price: 64.99,
    originalPrice: 79.99, category: "Apparel", gender: "men", sport: "Golf", image: r(APPAREL, 1),
    isSale: true, salePercent: 19, rating: 4.6, reviews: 198,
    colors: ["#FFFFFF", "#336600", "#1976D2"], sizes: ["S","M","L","XL","XXL"],
    description: "PRIMEGREEN recycled material with 4-way stretch. Performance eco polo for the modern golfer.",
  },
  {
    id: 272, name: "Puma CLOUDSPUN Polo", brand: "Puma", price: 69.99,
    category: "Apparel", gender: "men", sport: "Golf", image: r(APPAREL, 2),
    rating: 4.5, reviews: 143, colors: ["#E31837", "#FFFFFF", "#000000"], sizes: ["S","M","L","XL"],
    description: "CLOUDSPUN proprietary fabric feels like a second skin. Advanced moisture management on the course.",
  },
  {
    id: 273, name: "UA Playoff 3.0 Polo", brand: "Under Armour", price: 69.99,
    category: "Apparel", gender: "men", sport: "Golf", image: r(APPAREL, 3),
    rating: 4.6, reviews: 156, colors: ["#1976D2", "#FFFFFF", "#000000"], sizes: ["S","M","L","XL","XXL"],
    description: "HeatGear fabric with anti-pick, anti-pill face. Stretch construction for unrestricted swing.",
  },
  {
    id: 274, name: "NB Tournament Polo", brand: "New Balance", price: 74.99,
    originalPrice: 89.99, category: "Apparel", gender: "men", sport: "Golf", image: r(APPAREL, 0),
    isSale: true, salePercent: 17, rating: 4.4, reviews: 78,
    colors: ["#E3000B", "#FFFFFF"], sizes: ["S","M","L","XL","XXL"],
    description: "NB Dry moisture-wicking polo with UV protection. Relaxed performance fit for long rounds.",
  },
  {
    id: 275, name: "Reebok Active Golf Polo", brand: "Reebok", price: 49.99,
    category: "Apparel", gender: "men", sport: "Golf", image: r(APPAREL, 1),
    rating: 4.3, reviews: 67, colors: ["#CC0000", "#FFFFFF"], sizes: ["S","M","L","XL"],
    description: "Speedwick fabric with a regular-fit collar polo design. Classic Vector golf styling.",
  },

  // ── TENNIS · APPAREL ─────────────────────────────────────────
  {
    id: 280, name: "Nike Court Dri-FIT Polo", brand: "Nike", price: 69.99,
    category: "Apparel", gender: "men", sport: "Tennis", image: r(APPAREL, 2),
    isNew: true, rating: 4.7, reviews: 189, colors: ["#FF6B35", "#FFFFFF", "#000000"], sizes: ["S","M","L","XL","XXL"],
    description: "Dri-FIT technology polo as worn by Rafa Nadal. Court-ready style with breathable mesh panels.",
  },
  {
    id: 281, name: "Adidas Freelift Match Polo", brand: "Adidas", price: 59.99,
    originalPrice: 74.99, category: "Apparel", gender: "men", sport: "Tennis", image: r(APPAREL, 3),
    isSale: true, salePercent: 20, rating: 4.5, reviews: 134,
    colors: ["#FFFFFF", "#000000"], sizes: ["S","M","L","XL","XXL"],
    description: "Climalite fabric with 4-way stretch FreeLift design. Elevated arm mobility for serves and volleys.",
  },
  {
    id: 282, name: "UA Challenger II Polo", brand: "Under Armour", price: 54.99,
    category: "Apparel", gender: "men", sport: "Tennis", image: r(APPAREL, 0),
    rating: 4.4, reviews: 98, colors: ["#1976D2", "#FFFFFF"], sizes: ["S","M","L","XL"],
    description: "HeatGear fabric with moisture transport. Performance polo that keeps you cool set after set.",
  },
  {
    id: 283, name: "NB Tournament Crew Tee", brand: "New Balance", price: 44.99,
    category: "Apparel", gender: "men", sport: "Tennis", image: r(APPAREL, 1),
    rating: 4.5, reviews: 87, colors: ["#E3000B", "#FFFFFF", "#000000"], sizes: ["S","M","L","XL","XXL"],
    description: "Lightweight NB Dry fabric with ventilation zones behind the neck and underarms.",
  },
  {
    id: 284, name: "Puma Match Polo", brand: "Puma", price: 49.99,
    originalPrice: 59.99, category: "Apparel", gender: "men", sport: "Tennis", image: r(APPAREL, 2),
    isSale: true, salePercent: 17, rating: 4.3, reviews: 76,
    colors: ["#E31837", "#FFFFFF"], sizes: ["S","M","L","XL"],
    description: "dryCELL moisture management polo with stretch fabric. Ready for hard court or clay.",
  },

  // ── BASEBALL · APPAREL ───────────────────────────────────────
  {
    id: 290, name: "Nike Pro Baseball Jersey", brand: "Nike", price: 89.99,
    category: "Apparel", gender: "men", sport: "Baseball", image: r(APPAREL, 3),
    isNew: true, rating: 4.7, reviews: 198, colors: ["#E31837", "#000000", "#FFFFFF"], sizes: ["S","M","L","XL","XXL"],
    description: "Dri-FIT mesh jersey with tackle-twill number option. Team-grade construction for competitive play.",
  },
  {
    id: 291, name: "Adidas Batting Practice Jersey", brand: "Adidas", price: 59.99,
    originalPrice: 74.99, category: "Apparel", gender: "men", sport: "Baseball", image: r(APPAREL, 0),
    isSale: true, salePercent: 20, rating: 4.4, reviews: 134,
    colors: ["#FFFFFF", "#000000", "#1976D2"], sizes: ["S","M","L","XL","XXL"],
    description: "Full-button AEROREADY jersey with mesh back panel. Stay cool in the dugout and on deck.",
  },
  {
    id: 292, name: "UA Performance Baseball Tee", brand: "Under Armour", price: 49.99,
    category: "Apparel", gender: "men", sport: "Baseball", image: r(APPAREL, 1),
    rating: 4.5, reviews: 112, colors: ["#1976D2", "#E31837", "#FFFFFF"], sizes: ["S","M","L","XL","XXL"],
    description: "Anti-odour, moisture-wicking compression base layer under jersey. Stay fresh for nine innings.",
  },
  {
    id: 293, name: "Puma Baseball 1/4 Zip", brand: "Puma", price: 44.99,
    category: "Apparel", gender: "men", sport: "Baseball", image: r(APPAREL, 2),
    rating: 4.3, reviews: 87, colors: ["#E31837", "#000000"], sizes: ["S","M","L","XL"],
    description: "dryCELL training quarter-zip with athletic fit. Warm up in the bullpen then strip off easily.",
  },
  {
    id: 294, name: "NB Baseball Batting Jacket", brand: "New Balance", price: 69.99,
    originalPrice: 84.99, category: "Apparel", gender: "men", sport: "Baseball", image: r(APPAREL, 3),
    isSale: true, salePercent: 18, rating: 4.6, reviews: 78,
    colors: ["#E3000B", "#FFFFFF", "#000000"], sizes: ["S","M","L","XL","XXL"],
    description: "Wind-resistant shell with stretch back panel. Full zip warm-up jacket for cold game days.",
  },

  // ── ACCESSORIES – ALL SPORTS ─────────────────────────────────
  {
    id: 300, name: "Nike Running Belt Pack", brand: "Nike", price: 24.99,
    category: "Accessories", gender: "men", sport: "Running", image: r(ACCESSORY, 0),
    isNew: true, rating: 4.6, reviews: 212, colors: ["#000000", "#7CFC89"], sizes: ["One Size"],
    description: "Zippered expandable pouch with phone pocket and water bottle sleeve. Adjustable waist band.",
  },
  {
    id: 301, name: "Adidas Running Cap", brand: "Adidas", price: 22.99,
    originalPrice: 29.99, category: "Accessories", gender: "men", sport: "Running", image: r(ACCESSORY, 1),
    isSale: true, salePercent: 23, rating: 4.5, reviews: 178,
    colors: ["#000000", "#FFFFFF", "#1976D2"], sizes: ["One Size"],
    description: "AEROREADY moisture-wicking sweatband with UPF 30+ crown. Perforated back panel for airflow.",
  },
  {
    id: 302, name: "UA HOVR Arm Sleeve", brand: "Under Armour", price: 19.99,
    category: "Accessories", gender: "men", sport: "Running", image: r(ACCESSORY, 2),
    rating: 4.4, reviews: 134, colors: ["#1976D2", "#000000"], sizes: ["S/M", "L/XL"],
    description: "UPF 30+ compression arm sleeve with 4-way stretch. Sun protection for long outdoor runs.",
  },
  {
    id: 303, name: "Puma Running Socks 3-Pack", brand: "Puma", price: 14.99,
    category: "Accessories", gender: "men", sport: "Running", image: r(ACCESSORY, 0),
    rating: 4.5, reviews: 245, colors: ["#E31837", "#FFFFFF", "#000000"], sizes: ["S", "M", "L"],
    description: "Arch support band with anti-blister toe seam. Cushioned heel and toe in moisture-wicking fabric.",
  },
  {
    id: 304, name: "NB Run Beanie", brand: "New Balance", price: 24.99,
    originalPrice: 29.99, category: "Accessories", gender: "men", sport: "Running", image: r(ACCESSORY, 1),
    isSale: true, salePercent: 17, rating: 4.3, reviews: 112,
    colors: ["#E3000B", "#000000", "#FFFFFF"], sizes: ["One Size"],
    description: "Soft-touch thermal beanie with flat-seam construction. Winter running essential for cold mornings.",
  },
  {
    id: 305, name: "Nike Elite Crew Socks", brand: "Nike", price: 16.99,
    category: "Accessories", gender: "men", sport: "Running", image: r(ACCESSORY, 2),
    isNew: true, rating: 4.7, reviews: 312, colors: ["#FFFFFF", "#000000"], sizes: ["S","M","L"],
    description: "Dri-FIT fabric with cushioned footbed and targeted arch support for mile after mile comfort.",
  },
  {
    id: 310, name: "Nike Pro Basketball Knee Sleeve", brand: "Nike", price: 29.99,
    category: "Accessories", gender: "men", sport: "Basketball", image: r(ACCESSORY, 0),
    rating: 4.6, reviews: 198, colors: ["#000000", "#E31837"], sizes: ["S","M","L","XL"],
    description: "Dri-FIT mesh compression knee sleeve with targeted support zone. NBA player-preferred.",
  },
  {
    id: 311, name: "UA Armourfleece Basketball Bag", brand: "Under Armour", price: 49.99,
    originalPrice: 64.99, category: "Accessories", gender: "men", sport: "Basketball", image: r(ACCESSORY, 1),
    isSale: true, salePercent: 23, rating: 4.5, reviews: 143,
    colors: ["#1976D2", "#000000"], sizes: ["One Size"],
    description: "Vented shoe compartment with padded team backpack straps. Fits a full kit plus hydration.",
  },
  {
    id: 312, name: "Adidas Basketball Shooting Sleeve", brand: "Adidas", price: 19.99,
    category: "Accessories", gender: "men", sport: "Basketball", image: r(ACCESSORY, 2),
    rating: 4.4, reviews: 134, colors: ["#000000", "#FFD700", "#FFFFFF"], sizes: ["S","M","L","XL"],
    description: "Compression shooting sleeve with ergonomic elbow joint. Worn by NBA players worldwide.",
  },
  {
    id: 313, name: "Nike Golf Cap", brand: "Nike", price: 27.99,
    category: "Accessories", gender: "men", sport: "Golf", image: r(ACCESSORY, 0),
    isNew: true, rating: 4.7, reviews: 167, colors: ["#FFFFFF", "#000000", "#336600"], sizes: ["One Size"],
    description: "Dri-FIT fabric with adjustable back strap. Low-profile 6-panel design for on-course style.",
  },
  {
    id: 314, name: "Adidas Golf Glove", brand: "Adidas", price: 19.99,
    originalPrice: 24.99, category: "Accessories", gender: "men", sport: "Golf", image: r(ACCESSORY, 1),
    isSale: true, salePercent: 20, rating: 4.5, reviews: 134,
    colors: ["#FFFFFF"], sizes: ["S","M","L","XL"],
    description: "Premium Cabretta leather palm with synthetic back. Tour-level grip and breathability.",
  },
  {
    id: 315, name: "UA Storm Golf Bag", brand: "Under Armour", price: 179.99,
    category: "Accessories", gender: "men", sport: "Golf", image: r(ACCESSORY, 2),
    rating: 4.6, reviews: 87, colors: ["#1976D2", "#000000"], sizes: ["One Size"],
    description: "UA Storm water-resistant stand bag with 14-way top and dual carry straps.",
  },
  {
    id: 316, name: "NB Performance Golf Glove", brand: "New Balance", price: 17.99,
    category: "Accessories", gender: "men", sport: "Golf", image: r(ACCESSORY, 0),
    rating: 4.3, reviews: 78, colors: ["#E3000B", "#FFFFFF"], sizes: ["S","M","L","XL"],
    description: "Perforated Cabretta leather with mesh back vents. Reliable grip in wet or dry conditions.",
  },
  {
    id: 320, name: "Nike Court Tennis Bag", brand: "Nike", price: 59.99,
    category: "Accessories", gender: "men", sport: "Tennis", image: r(ACCESSORY, 1),
    isNew: true, rating: 4.6, reviews: 134, colors: ["#FF6B35", "#000000"], sizes: ["One Size"],
    description: "Thermo-guard racket compartment with side accessory pockets. Holds two rackets easily.",
  },
  {
    id: 321, name: "Adidas Tennis Wristband", brand: "Adidas", price: 12.99,
    originalPrice: 16.99, category: "Accessories", gender: "men", sport: "Tennis", image: r(ACCESSORY, 2),
    isSale: true, salePercent: 24, rating: 4.5, reviews: 198,
    colors: ["#FFFFFF", "#000000", "#1976D2"], sizes: ["One Size"],
    description: "Terry cloth sweatband with AEROREADY integration. Stays in place through five-set matches.",
  },
  {
    id: 322, name: "UA Baseball Batting Glove", brand: "Under Armour", price: 34.99,
    category: "Accessories", gender: "men", sport: "Baseball", image: r(ACCESSORY, 0),
    isNew: true, rating: 4.7, reviews: 156, colors: ["#1976D2", "#E31837", "#000000"], sizes: ["S","M","L","XL"],
    description: "UA's most popular batting glove. Pittards digital leather palm with HeatGear back strap.",
  },
  {
    id: 323, name: "Nike Alpha Baseball Helmet", brand: "Nike", price: 64.99,
    originalPrice: 79.99, category: "Accessories", gender: "men", sport: "Baseball", image: r(ACCESSORY, 1),
    isSale: true, salePercent: 19, rating: 4.6, reviews: 112,
    colors: ["#E31837", "#000000", "#FFFFFF"], sizes: ["S","M","L"],
    description: "ABS shell with EPS foam liner. Ventilated interior keeps you cool at the plate.",
  },
  {
    id: 324, name: "Adidas Baseball Cap", brand: "Adidas", price: 24.99,
    category: "Accessories", gender: "men", sport: "Baseball", image: r(ACCESSORY, 2),
    rating: 4.5, reviews: 187, colors: ["#000000", "#E31837", "#FFFFFF"], sizes: ["One Size"],
    description: "Structured crown with pre-curved bill. AEROREADY sweatband for a cool, focused game.",
  },
  {
    id: 325, name: "Reebok Running Headband", brand: "Reebok", price: 9.99,
    originalPrice: 12.99, category: "Accessories", gender: "men", sport: "Running", image: r(ACCESSORY, 0),
    isSale: true, salePercent: 23, rating: 4.3, reviews: 145,
    colors: ["#CC0000", "#FFFFFF", "#000000"], sizes: ["One Size"],
    description: "Moisture-wicking silicone grip headband. Keeps hair and sweat out of your eyes on long runs.",
  },
  {
    id: 326, name: "Puma Basketball Ankle Support", brand: "Puma", price: 22.99,
    category: "Accessories", gender: "men", sport: "Basketball", image: r(ACCESSORY, 1),
    rating: 4.4, reviews: 98, colors: ["#E31837", "#000000"], sizes: ["S","M","L","XL"],
    description: "Neoprene ankle sleeve with lateral support straps. Lightweight protection for aggressive play.",
  },
  {
    id: 327, name: "Reebok Tennis Wristband Set", brand: "Reebok", price: 14.99,
    category: "Accessories", gender: "men", sport: "Tennis", image: r(ACCESSORY, 2),
    rating: 4.3, reviews: 87, colors: ["#CC0000", "#FFFFFF"], sizes: ["One Size"],
    description: "Terry-lined cotton/poly wristband set of 2. Absorbs perspiration and looks sharp on court.",
  },
];
