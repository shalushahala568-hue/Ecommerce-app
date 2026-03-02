"use client"
import Image from "next/image"
import { useCart } from "../context/CartContext"

export default function CartItem({ item }: any) {
  const { removeFromCart } = useCart()

  return (
    <div className="flex items-center justify-between bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition mb-5">
      
      {/* Left Section */}
      <div className="flex items-center gap-5">
        {item.image && (
          <Image
            src={item.image}
            alt={item.title}
            width={70}
            height={70}
            className="object-contain bg-gray-100 p-2 rounded-lg"
          />
        )}

        <div>
          <h3 className="font-semibold text-lg text-gray-900">
            {item.title}
          </h3>
          <p className="text-gray-600 text-sm mt-1">
            ${item.price} × {item.quantity}
          </p>
        </div>
      </div>

      {/* Remove Button */}
      <button
        onClick={() => removeFromCart(item.id)}
        className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
      >
        Remove
      </button>
    </div>
  )
}