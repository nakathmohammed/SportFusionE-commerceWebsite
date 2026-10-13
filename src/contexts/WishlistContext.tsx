import { createContext, useContext } from "react";
import type { Product } from "../data/products";

interface WishlistContextValue {
  items: Product[];
  isWishlisted: (productId: number) => boolean;
  toggleWishlist: (product: Product) => void;
  removeFromWishlist: (product: Product) => void;
}

const WishlistContext = createContext<WishlistContextValue | null>(null);

export const WishlistProvider = WishlistContext.Provider;

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) throw new Error("useWishlist must be used within WishlistProvider");
  return context;
}
