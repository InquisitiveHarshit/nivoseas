import { Suspense } from "react";
import { Metadata } from "next";
import { connection } from "next/server";
import { getDbProducts } from "@/lib/products-store";
import ProductListingClient from "./ProductListingClient";
import { ProductGridSkeleton } from "@/components/ui/ProductCardSkeleton";

export const metadata: Metadata = {
  title: "Complete Lighting Catalogue | Nivoseas Lighting LLP",
  description:
    "Explore our complete range of handcrafted chandeliers, outdoor gate fixtures, architectural LED downlights, and ceiling fans. Based in Sector 104, Noida.",
};

  async function ProductListingLoader() {
    await connection();
    const products = await getDbProducts();
    return <ProductListingClient initialProducts={products} />;
  }

  export default function ProductsPage() {
    return (
      <Suspense
        fallback={
          <div className="min-h-screen bg-[#F3EDE4] text-[#2A1810] pt-28 pb-24 px-6 sm:px-8 lg:px-12">
            <div className="max-w-7xl mx-auto">
              <div className="skeleton h-10 w-64 rounded-full mb-10" />
              <ProductGridSkeleton count={8} />
            </div>
          </div>
        }
      >
        <ProductListingLoader />
      </Suspense>
    );
  }

