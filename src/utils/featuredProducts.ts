import type { Product } from "../data/products"

export const featuredBrandOrder = [
  "Nike",
  "Adidas",
  "Puma",
  "Under Armour",
  "Reebok",
  "New Balance",
] as const

const featuredCategoryOrder: Product["category"][] = [
  "Shoes",
  "Apparel",
  "Accessories",
]

const baseProductScore = (product: Product) =>
  (product.featured ? 1000 : 0) +
  (product.isNew ? 100 : 0) +
  product.rating * 20 +
  Math.min(product.reviews, 250) / 25 +
  (product.imageFit === "contain" ? 10 : 0)

const curateBrandProducts = (
  catalog: Product[],
  brand: string,
  limit: number,
) => {
  const candidates = catalog
    .filter((product) => product.brand === brand)
    .sort(
      (a, b) =>
        baseProductScore(b) - baseProductScore(a) ||
        b.reviews - a.reviews ||
        a.id - b.id,
    )
  const selected: Product[] = []
  const categoryCounts = new Map<Product["category"], number>()
  const audiences = new Set<Product["gender"]>()
  const sports = new Set<string>()

  while (selected.length < limit) {
    const remaining = candidates.filter(
      (product) => !selected.some((item) => item.id === product.id),
    )
    if (remaining.length === 0) break

    const underrepresentedCategories = featuredCategoryOrder.filter(
      (category) =>
        remaining.some((product) => product.category === category) &&
        (categoryCounts.get(category) ?? 0) < 2,
    )
    const eligible =
      underrepresentedCategories.length > 0
        ? remaining.filter((product) =>
            underrepresentedCategories.includes(product.category),
          )
        : remaining

    const next = [...eligible].sort((a, b) => {
      const diversityScore = (product: Product) =>
        baseProductScore(product) +
        (audiences.has(product.gender) ? 0 : 18) +
        (product.sport && !sports.has(product.sport) ? 10 : 0)
      return (
        diversityScore(b) - diversityScore(a) ||
        b.reviews - a.reviews ||
        a.id - b.id
      )
    })[0]

    selected.push(next)
    categoryCounts.set(
      next.category,
      (categoryCounts.get(next.category) ?? 0) + 1,
    )
    audiences.add(next.gender)
    if (next.sport) sports.add(next.sport)
  }

  return selected
}

export const getCuratedFeaturedProducts = (
  catalog: Product[],
  brand: string,
  limit = 6,
) => {
  if (brand !== "All") return curateBrandProducts(catalog, brand, limit)

  return featuredBrandOrder.flatMap((brandName, index) => {
    const brandProducts = curateBrandProducts(catalog, brandName, limit)
    const targetCategory =
      featuredCategoryOrder[index % featuredCategoryOrder.length]
    return [
      brandProducts.find((product) => product.category === targetCategory) ??
        brandProducts[0],
    ].filter((product): product is Product => Boolean(product))
  })
}
