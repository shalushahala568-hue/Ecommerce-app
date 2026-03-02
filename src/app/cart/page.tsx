"use client"
import Image from "next/image"
import { useCart } from "../context/CartContext"

export default function CartPage() {
  const {
    cart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    totalPrice,
  } = useCart()

  return (
    <div className="min-h-screen bg-gray-50 py-16 px-6">
      <div className="max-w-6xl mx-auto">
        
        {/* Heading */}
        <h2 className="text-4xl font-bold mb-10 text-center">
          Shopping Cart
        </h2>

        {/* Empty Cart */}
        {cart.length === 0 && (
          <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
            <p className="text-gray-500 text-lg">
              Your cart is currently empty 🛒
            </p>
          </div>
        )}

        {/* Cart Items */}
        <div className="space-y-6">
          {cart.map(item => (
            <div
              key={item.id}
              className="flex flex-col md:flex-row items-center justify-between bg-white p-6 rounded-2xl shadow-sm hover:shadow-lg transition"
            >
              {/* Product Info */}
              <div className="flex items-center gap-6 w-full md:w-auto">
                {item.image && (
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={100}
                    height={100}
                    className="object-contain rounded-lg bg-gray-100 p-2"
                  />
                )}

                <div>
                  <h3 className="font-semibold text-lg text-gray-900">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 mt-1">
                    ${item.price}
                  </p>
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center gap-4 mt-6 md:mt-0">

                {/* Quantity Controls */}
                <div className="flex items-center border rounded-lg overflow-hidden">
                  <button
                    onClick={() => decreaseQuantity(item.id)}
                    className="px-4 py-2 bg-gray-100 hover:bg-gray-200 transition"
                  >
                    −
                  </button>

                  <span className="px-4 font-semibold">
                    {item.quantity}
                  </span>

                  <button
                    onClick={() => increaseQuantity(item.id)}
                    className="px-4 py-2 bg-gray-100 hover:bg-gray-200 transition"
                  >
                    +
                  </button>
                </div>

                {/* Remove Button */}
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="px-5 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                >
                  Remove
                </button>

              </div>
            </div>
          ))}
        </div>

        {/* Total Section */}
        {cart.length > 0 && (
          <div className="mt-12 bg-white rounded-2xl shadow-sm p-8 flex flex-col md:flex-row justify-between items-center">
            <div className="text-2xl font-bold">
              Total: ${totalPrice.toFixed(2)}
            </div>

            <button className="mt-6 md:mt-0 px-8 py-3 bg-indigo-600 text-white rounded-xl text-lg hover:bg-indigo-700 transition">
              Proceed to Checkout
            </button>
          </div>
        )}

      </div>
    </div>
  )
}