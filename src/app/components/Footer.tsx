"use client"

import Link from "next/link"

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }

  return (
    <footer className="bg-gray-950 text-gray-400 mt-20">
      
      {/* Back To Top */}
      <div
        onClick={scrollToTop}
        className="bg-gray-900 text-center py-4 cursor-pointer 
                   hover:bg-gray-800 transition font-medium tracking-wide"
      >
        ↑ Back to Top
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-2 md:grid-cols-4 gap-10">

        {/* Brand Section */}
        <div className="col-span-2 md:col-span-1">
          <h2 className="text-2xl font-bold text-white mb-4">
            NovaCart
          </h2>
          <p className="text-sm leading-6">
            A modern ecommerce platform delivering quality products 
            with speed, security, and seamless shopping experience.
          </p>
        </div>

        {/* Shop */}
        <div>
          <h3 className="font-semibold mb-5 text-white uppercase text-sm tracking-wider">
            Shop
          </h3>
          <ul className="space-y-3 text-sm">
            <li><Link href="/products" className="hover:text-white transition">All Products</Link></li>
            <li><Link href="/cart" className="hover:text-white transition">Cart</Link></li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="font-semibold mb-5 text-white uppercase text-sm tracking-wider">
            Company
          </h3>
          <ul className="space-y-3 text-sm">
            <li><Link href="/about" className="hover:text-white transition">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-white transition">Contact</Link></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="font-semibold mb-5 text-white uppercase text-sm tracking-wider">
            Support
          </h3>
          <ul className="space-y-3 text-sm">
            <li><Link href="/products" className="hover:text-white transition">Browse Products</Link></li>
            <li><Link href="/contact" className="hover:text-white transition">Help Center</Link></li>
          </ul>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 text-center py-6 text-sm text-gray-500">
        © {new Date().getFullYear()} NovaCart. All rights reserved.
      </div>

    </footer>
  )
}