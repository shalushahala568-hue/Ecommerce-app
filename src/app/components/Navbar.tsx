"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCart } from "@/app/context/CartContext";
import { ShoppingCart } from "lucide-react";
import { useState, useEffect } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { totalItems } = useCart();
  const isProductsPage = pathname === "/products";
  const [search, setSearch] = useState("");

  useEffect(() => {
    const query = searchParams.get("query");
    if (query) setSearch(query);
  }, [searchParams]);

  const linkStyle = (path: string) =>
    `transition font-medium ${
      pathname.startsWith(path)
        ? "text-yellow-300"
        : "text-white hover:text-yellow-200"
    }`;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/products?query=${search}`);
  };

  return (
    <nav className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 
                    sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-8 py-4 flex items-center gap-8">
        
        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-extrabold text-white"
        >
          NovaCart
        </Link>

        {/* Search Bar */}
        {isProductsPage && (
          <form
            onSubmit={handleSearch}
            className="flex flex-1 max-w-xl rounded-xl overflow-hidden bg-white"
          >
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 px-4 py-2 outline-none text-gray-700"
            />
            <button
              type="submit"
              className="bg-indigo-600 px-6 text-white font-medium hover:bg-indigo-700 transition"
            >
              Search
            </button>
          </form>
        )}

        {/* Nav Links */}
        <div className="flex gap-8 items-center text-sm ml-auto">
          <Link href="/products" className={linkStyle("/products")}>
            Products
          </Link>
          <Link href="/about" className={linkStyle("/about")}>
            About
          </Link>
          <Link href="/contact" className={linkStyle("/contact")}>
            Contact
          </Link>

          {/* Cart */}
          <Link
            href="/cart"
            className="relative text-white hover:text-yellow-200 transition"
          >
            <ShoppingCart size={22} />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-3 bg-yellow-400 
                               text-black text-xs px-2 py-0.5 
                               rounded-full shadow-md">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}