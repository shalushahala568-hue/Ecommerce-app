"use client"

import Image from "next/image"
import Link from "next/link"
import AddToCartButton from "./AddToCartButton"
import { Product } from "@/app/context/CartContext"

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group bg-white rounded-2xl border p-5 
                    hover:shadow-xl transition-all duration-300 
                    flex flex-col">

      {/* Product Image */}
      <Link href={`/products/${product.id}`} className="flex justify-center">
        <div className="bg-gray-50 p-6 rounded-xl w-full flex justify-center">
          <Image
            src={product.image}
            alt={product.title}
            width={200}
            height={200}
            className="object-contain h-40 transition-transform 
                       duration-300 group-hover:scale-105"
          />
        </div>
      </Link>

      {/* Product Info */}
      <div className="flex flex-col flex-grow mt-5">
        <Link href={`/products/${product.id}`}>
          <h3 className="font-semibold text-gray-900 
                         line-clamp-2 hover:text-indigo-600 
                         transition-colors duration-200 min-h-[48px]">
            {product.title}
          </h3>
        </Link>

        <p className="text-lg font-bold text-indigo-600 mt-3">
          ${product.price}
        </p>

        {/* Spacer */}
        <div className="mt-auto pt-4">
          <AddToCartButton product={product} />
        </div>
      </div>

    </div>
  )
}