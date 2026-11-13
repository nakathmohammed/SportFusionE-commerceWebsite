import {
  promotionDefinitions,
  type Product,
  type PromotionId,
} from "../data/products"

export interface ProductSearchResult {
  product: Product
  score: number
  exact: boolean
}

export interface SearchSuggestion {
  id: string
  label: string
  detail: string
  query: string
  image?: string
  promotion?: PromotionId
}

const audienceAliases: Record<string, Product["gender"]> = {
  man: "men",
  men: "men",
  mens: "men",
  male: "men",
  woman: "women",
  women: "women",
  womens: "women",
  female: "women",
  kid: "kids",
  kids: "kids",
  child: "kids",
  children: "kids",
  childrens: "kids",
  youth: "kids",
  unisex: "unisex",
}

const categoryAliases: Record<string, Product["category"]> = {
  shoe: "Shoes",
  shoes: "Shoes",
  sneaker: "Shoes",
  sneakers: "Shoes",
  trainer: "Shoes",
  trainers: "Shoes",
  apparel: "Apparel",
  clothing: "Apparel",
  clothes: "Apparel",
  accessory: "Accessories",
  accessories: "Accessories",
  equipment: "Equipment",
}

const ignoredTerms = new Set([
  "a",
  "an",
  "and",
  "for",
  "gear",
  "in",
  "of",
  "product",
  "products",
  "sport",
  "sports",
  "sportswear",
  "the",
])

const promotionPhrases: Array<{
  id: PromotionId
  phrases: string[]
}> = [
  {
    id: "bogo",
    phrases: ["buy 1 get 1 free", "buy one get one free", "bogo"],
  },
  { id: "summer-sale", phrases: ["summer sale"] },
  { id: "clearance", phrases: ["clearance event", "clearance"] },
]

export const normalizeSearchText = (value: string) =>
  value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ")

const containsTerm = (text: string, term: string) => {
  const stem = (token: string) => {
    if (token.length > 4 && token.endsWith("ies"))
      return `${token.slice(0, -3)}y`
    if (token.length > 3 && token.endsWith("s")) return token.slice(0, -1)
    return token
  }
  const termStem = stem(term)
  const words = text.split(" ")
  return words.some(
    (word) =>
      word === term ||
      stem(word) === termStem ||
      (term.length >= 3 && word.startsWith(term)) ||
      (word.length >= 4 && term.startsWith(word)),
  )
}

const productSearchText = (product: Product) => {
  const promotionText = (product.promotions ?? [])
    .map((promotion) => {
      const definition = promotionDefinitions[promotion]
      return `${definition.label} ${definition.shortLabel}`
    })
    .join(" ")

  return normalizeSearchText(
    [
      product.name,
      product.brand,
      product.category,
      product.category === "Apparel" ? "clothing clothes" : "",
      product.category === "Shoes" ? "shoe sneaker trainer" : "",
      product.category === "Accessories" ? "accessory" : "",
      product.gender,
      product.gender === "men" ? "mens man male" : "",
      product.gender === "women" ? "womens woman female" : "",
      product.gender === "kids" ? "kid children childrens youth" : "",
      product.sport,
      product.ageGroup,
      product.description,
      ...(product.colors ?? []),
      ...(product.sizes ?? []),
      product.isNew ? "new arrival" : "",
      product.isSale ? "sale discount" : "",
      promotionText,
    ]
      .filter(Boolean)
      .join(" "),
  )
}

interface ParsedSearch {
  audience?: Product["gender"]
  brand?: string
  sport?: string
  category?: Product["category"]
  promotion?: PromotionId | "sale"
  freeTerms: string[]
}

const removePhrase = (value: string, phrase: string) =>
  value.replace(
    new RegExp(`(^| )${phrase.replace(/ /g, "\\s+")}(?= |$)`, "g"),
    " ",
  )

export const parseProductSearch = (
  query: string,
  catalog: Product[],
): ParsedSearch => {
  const normalized = normalizeSearchText(query)
  let remainder = ` ${normalized} `

  const promotionMatch = promotionPhrases.find(({ phrases }) =>
    phrases.some((phrase) => normalized.includes(phrase)),
  )
  let promotion: ParsedSearch["promotion"]
  if (promotionMatch) {
    promotion = promotionMatch.id
    for (const phrase of promotionMatch.phrases) {
      remainder = removePhrase(remainder, phrase)
    }
  } else if (normalized.split(" ").includes("sale")) {
    promotion = "sale"
    remainder = removePhrase(remainder, "sale")
  }

  const availableBrands = Array.from(
    new Set(catalog.map((product) => product.brand)),
  ).sort((a, b) => b.length - a.length)
  const brand = availableBrands.find((item) =>
    normalized.includes(normalizeSearchText(item)),
  )
  if (brand) remainder = removePhrase(remainder, normalizeSearchText(brand))

  const tokens = normalizeSearchText(remainder).split(" ").filter(Boolean)
  const audienceToken = tokens.find((token) => audienceAliases[token])
  const audience = audienceToken ? audienceAliases[audienceToken] : undefined
  const categoryToken = tokens.find((token) => categoryAliases[token])
  const category = categoryToken ? categoryAliases[categoryToken] : undefined

  const availableSports = Array.from(
    new Set(
      catalog
        .map((product) => product.sport)
        .filter((sport): sport is string => Boolean(sport)),
    ),
  ).sort((a, b) => b.length - a.length)
  const sport = availableSports.find((item) =>
    normalized.includes(normalizeSearchText(item)),
  )

  const consumed = new Set(
    [audienceToken, categoryToken, sport && normalizeSearchText(sport)]
      .filter(Boolean)
      .flatMap((value) => value!.split(" ")),
  )
  const freeTerms = tokens.filter(
    (token) => !consumed.has(token) && !ignoredTerms.has(token),
  )

  return { audience, brand, sport, category, promotion, freeTerms }
}

export const searchProducts = (
  query: string,
  catalog: Product[],
): ProductSearchResult[] => {
  if (!normalizeSearchText(query)) return []

  const parsed = parseProductSearch(query, catalog)
  const criteriaCount =
    Number(Boolean(parsed.audience)) +
    Number(Boolean(parsed.brand)) +
    Number(Boolean(parsed.sport)) +
    Number(Boolean(parsed.category)) +
    Number(Boolean(parsed.promotion)) +
    parsed.freeTerms.length

  const ranked = catalog.map((product) => {
    const searchable = productSearchText(product)
    const checks = [
      {
        active: Boolean(parsed.audience),
        matches: !parsed.audience || product.gender === parsed.audience,
        weight: 18,
      },
      {
        active: Boolean(parsed.brand),
        matches: !parsed.brand || product.brand === parsed.brand,
        weight: 22,
      },
      {
        active: Boolean(parsed.sport),
        matches:
          !parsed.sport ||
          normalizeSearchText(product.sport ?? "") ===
            normalizeSearchText(parsed.sport),
        weight: 18,
      },
      {
        active: Boolean(parsed.category),
        matches: !parsed.category || product.category === parsed.category,
        weight: 16,
      },
      {
        active: Boolean(parsed.promotion),
        matches:
          !parsed.promotion ||
          (parsed.promotion === "sale"
            ? Boolean(product.isSale || product.promotions?.length)
            : product.promotions?.includes(parsed.promotion)),
        weight: 24,
      },
      ...parsed.freeTerms.map((term) => ({
        active: true,
        matches: containsTerm(searchable, term),
        weight: 8,
      })),
    ]

    const activeChecks = checks.filter((check) => check.active)
    const matchedChecks = activeChecks.filter((check) => check.matches)
    let score = matchedChecks.reduce((total, check) => total + check.weight, 0)
    const normalizedName = normalizeSearchText(product.name)
    if (
      parsed.freeTerms.length > 0 &&
      parsed.freeTerms.every((term) => containsTerm(normalizedName, term))
    ) {
      score += 12
    }
    if (product.featured) score += 1
    if (product.isNew) score += 0.5

    return {
      product,
      score,
      exact:
        activeChecks.length > 0 && activeChecks.every((check) => check.matches),
      matchedCount: matchedChecks.length,
    }
  })

  const exact = ranked.filter((result) => result.exact)
  if (exact.length > 0) {
    return exact
      .sort((a, b) => b.score - a.score)
      .map(({ product, score }) => ({ product, score, exact: true }))
  }

  const minimumMatches = criteriaCount <= 1 ? 1 : Math.max(2, criteriaCount - 1)
  return ranked
    .filter((result) => result.matchedCount >= minimumMatches)
    .sort(
      (a, b) =>
        b.matchedCount - a.matchedCount ||
        b.score - a.score ||
        b.product.rating - a.product.rating,
    )
    .slice(0, 24)
    .map(({ product, score }) => ({ product, score, exact: false }))
}

const audienceLabel: Record<string, string> = {
  men: "Men's",
  women: "Women's",
  kids: "Kids'",
  unisex: "Unisex",
}

export const getSearchSuggestions = (
  query: string,
  catalog: Product[],
  limit = 8,
): SearchSuggestion[] => {
  const normalized = normalizeSearchText(query)
  if (normalized.length < 2) return []

  const suggestions: SearchSuggestion[] = []
  const seen = new Set<string>()
  const add = (suggestion: SearchSuggestion) => {
    const key = normalizeSearchText(suggestion.label)
    if (seen.has(key) || suggestions.length >= limit) return
    seen.add(key)
    suggestions.push(suggestion)
  }

  for (const [promotion, definition] of Object.entries(
    promotionDefinitions,
  ) as Array<[PromotionId, typeof promotionDefinitions[PromotionId]]>) {
    if (normalizeSearchText(definition.label).includes(normalized)) {
      add({
        id: `promotion-${promotion}`,
        label: definition.label,
        detail: "Promotion collection",
        query: definition.label,
        promotion,
      })
    }
  }

  const parsed = parseProductSearch(query, catalog)
  const normalizedBrands = Array.from(
    new Set(catalog.map((product) => product.brand)),
  )
  const typedBrand = normalizedBrands.find((brand) =>
    normalizeSearchText(brand).startsWith(normalized),
  )
  const brand = parsed.brand ?? typedBrand

  if (brand) {
    const brandProducts = catalog.filter((product) => product.brand === brand)
    const categorySuggestions: Array<[Product["category"], string]> = [
      ["Shoes", "Shoes"],
      ["Apparel", "Clothing"],
      ["Accessories", "Accessories"],
    ]
    for (const [category, label] of categorySuggestions) {
      if (brandProducts.some((product) => product.category === category)) {
        add({
          id: `${brand}-${category}`,
          label: `${brand} ${label}`,
          detail: `${brandProducts.filter((product) => product.category === category).length} matching products`,
          query: `${brand} ${label}`,
        })
      }
    }
    if (brandProducts.some((product) => product.sport === "Running")) {
      add({
        id: `${brand}-running`,
        label: `${brand} Running Products`,
        detail: `${brandProducts.filter((product) => product.sport === "Running").length} matching products`,
        query: `${brand} running`,
      })
    }
    for (const gender of ["men", "women", "kids"] as const) {
      if (brandProducts.some((product) => product.gender === gender)) {
        add({
          id: `${brand}-${gender}`,
          label: `${brand} products for ${audienceLabel[gender].replace(/'s|'$/, "")}`,
          detail: `${brandProducts.filter((product) => product.gender === gender).length} matching products`,
          query: `${gender} ${brand}`,
        })
      }
    }
  } else if (parsed.audience) {
    const genderProducts = catalog.filter(
      (product) => product.gender === parsed.audience,
    )
    for (const [category, label] of [
      ["Shoes", "Shoes"],
      ["Apparel", "Clothing"],
      ["Accessories", "Accessories"],
    ] as const) {
      if (genderProducts.some((product) => product.category === category)) {
        add({
          id: `${parsed.audience}-${category}`,
          label: `${audienceLabel[parsed.audience]} ${label}`,
          detail: `${genderProducts.filter((product) => product.category === category).length} matching products`,
          query: `${parsed.audience} ${label}`,
        })
      }
    }
    if (genderProducts.some((product) => product.sport === "Running")) {
      add({
        id: `${parsed.audience}-running`,
        label: `${audienceLabel[parsed.audience]} Running Products`,
        detail: `${genderProducts.filter((product) => product.sport === "Running").length} matching products`,
        query: `${parsed.audience} running`,
      })
    }
  }

  for (const result of searchProducts(query, catalog).slice(0, 4)) {
    const activePromotion = result.product.promotions?.[0]
    const detail = activePromotion
      ? `${promotionDefinitions[activePromotion].label} · ${result.product.brand} · ${result.product.category}`
      : `${result.product.brand} · ${result.product.gender} · ${result.product.sport ?? result.product.category}`
    add({
      id: `product-${result.product.id}`,
      label: result.product.name,
      detail,
      query: result.product.name,
      image: result.product.image,
    })
  }

  return suggestions
}
