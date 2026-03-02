export const metadata = {
  title: "About NovaCart",
}

export default function AboutPage() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      
      {/* Heading */}
      <div className="text-center mb-14">
        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-indigo-600 to-blue-500 bg-clip-text text-transparent">
          About NovaCart
        </h1>
        <p className="text-gray-600 mt-4 text-lg max-w-2xl mx-auto">
          NovaCart is a next-generation ecommerce platform focused on
          speed, simplicity, and seamless digital shopping experiences.
        </p>
      </div>

      {/* Mission Section */}
      <div className="bg-gray-50 rounded-2xl p-10 shadow-sm mb-16">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">
          Our Mission
        </h2>
        <p className="text-gray-700 leading-7 text-lg">
          We aim to redefine online shopping by delivering premium-quality
          products with fast performance and user-friendly design.
          Our platform is built using modern web technologies to ensure
          reliability, scalability, and smooth user interaction.
        </p>
      </div>

      {/* Features Grid */}
      <div className="grid md:grid-cols-3 gap-10">
        
        <div className="bg-white border rounded-2xl p-8 text-center hover:shadow-xl transition duration-300">
          <div className="text-4xl mb-4">🚀</div>
          <h3 className="font-semibold text-gray-900 text-xl mb-3">
            Lightning Fast Delivery
          </h3>
          <p className="text-gray-600">
            Experience rapid shipping and dependable logistics across regions.
          </p>
        </div>

        <div className="bg-white border rounded-2xl p-8 text-center hover:shadow-xl transition duration-300">
          <div className="text-4xl mb-4">🔐</div>
          <h3 className="font-semibold text-gray-900 text-xl mb-3">
            Secure & Trusted Payments
          </h3>
          <p className="text-gray-600">
            Advanced encryption ensures every transaction remains safe and protected.
          </p>
        </div>

        <div className="bg-white border rounded-2xl p-8 text-center hover:shadow-xl transition duration-300">
          <div className="text-4xl mb-4">⭐</div>
          <h3 className="font-semibold text-gray-900 text-xl mb-3">
            Premium Quality Products
          </h3>
          <p className="text-gray-600">
            We carefully curate high-quality items to meet modern lifestyle needs.
          </p>
        </div>

      </div>
    </section>
  )
}