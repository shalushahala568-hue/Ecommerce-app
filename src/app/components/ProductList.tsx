import ProductCard from "./ProductCard"
import { Product } from "@/app/context/CartContext"

export default function ProductGrid({ products }: { products: Product[] }) {
  if (!products || products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="text-5xl mb-4">🛍</div>
        <h2 className="text-2xl font-semibold text-gray-800">
          No Products Found
        </h2>
        <p className="text-gray-500 mt-2">
          Try adjusting your search or browse other categories.
        </p>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div
        className="grid gap-8 
                   grid-cols-1 
                   sm:grid-cols-2 
                   md:grid-cols-3 
                   lg:grid-cols-4"
      >
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}