"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import type { Product } from "@/data/products";

interface ProductContextType {
  products: Product[];
  loading: boolean;
  /** true once the first fetch has finished (successfully or not) */
  loaded: boolean;
  refreshProducts: () => Promise<void>;
}

// No placeholder/default products: the list is empty until the database answers.
const ProductContext = createContext<ProductContextType>({
  products: [],
  loading: false,
  loaded: false,
  refreshProducts: async () => {},
});

// Module-level deduplication: guarantees only ONE in-flight fetch and an in-memory cache
let cachedProducts: Product[] | null = null;
let inflightPromise: Promise<Product[]> | null = null;

export async function fetchProductsOnce(): Promise<Product[]> {
  if (cachedProducts) return cachedProducts;
  if (inflightPromise) return inflightPromise;

  inflightPromise = (async () => {
    try {
      const res = await fetch("/api/products");
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        cachedProducts = json.data;
        return json.data as Product[];
      }
    } catch (err) {
      console.warn("Failed to fetch products:", err);
    } finally {
      inflightPromise = null;
    }
    return [];
  })();

  return inflightPromise;
}

export function ProductsProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    fetchProductsOnce()
      .then((data) => {
        if (isMounted) setProducts(data);
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
          setLoaded(true);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const refreshProducts = async () => {
    cachedProducts = null;
    setLoading(true);
    const data = await fetchProductsOnce();
    setProducts(data);
    setLoading(false);
    setLoaded(true);
  };

  return (
    <ProductContext.Provider value={{ products, loading, loaded, refreshProducts }}>
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  return useContext(ProductContext);
}
