"use client"

import { useCart, Product } from "@/app/context/CartContext"

export default function AddToCartButton({
  product,
}: {
  product: Product
}) {
  const { addToCart } = useCart()

  return (
    <button
      onClick={() => addToCart(product)}
      className="group relative inline-flex items-center justify-center px-8 py-3 
                 bg-indigo-600 text-white font-semibold rounded-xl 
                 shadow-md hover:shadow-xl hover:bg-indigo-700 
                 transition-all duration-300 active:scale-95"
    >
      <span className="mr-2 transition-transform group-hover:translate-x-1">
        🛒
      </span>
      Add to Cart
    </button>
  )
}