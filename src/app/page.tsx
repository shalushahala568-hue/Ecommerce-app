import Link from "next/link";

export default function Home() {
  return (
    <section className="relative w-full h-[90vh] overflow-hidden 
                        bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500">

      {/* Soft Glow Effect */}
      <div className="absolute w-96 h-96 bg-white/20 rounded-full blur-3xl 
                      top-10 left-10 animate-pulse" />

      <div className="absolute w-96 h-96 bg-white/20 rounded-full blur-3xl 
                      bottom-10 right-10 animate-pulse" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center 
                      text-center text-white px-6 h-full">

        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
          Discover the Future of <span className="text-yellow-300">Online Shopping</span>
        </h1>

        <p className="text-lg md:text-xl mb-10 max-w-2xl text-gray-100">
          Premium products, seamless experience, and exclusive deals —
          all in one modern ecommerce platform.
        </p>

        <div className="flex gap-6 flex-wrap justify-center">
          <Link
            href="/products"
            className="bg-white text-indigo-700 
                       px-10 py-4 rounded-full text-lg font-semibold 
                       transition transform hover:scale-105 shadow-xl"
          >
            Shop Now
          </Link>

          <Link
            href="/about"
            className="border border-white 
                       px-10 py-4 rounded-full text-lg font-semibold 
                       hover:bg-white hover:text-indigo-700 transition"
          >
            Learn More
          </Link>
        </div>

      </div>
    </section>
  );
}