export default function ContactPage() {
  return (
    <section className="min-h-screen bg-gray-50 py-20 px-6">
      <div className="max-w-4xl mx-auto">
        
        {/* Heading */}
        <div className="text-center mb-14">
          <h1 className="text-5xl font-extrabold bg-gradient-to-r 
                         from-indigo-600 to-blue-500 
                         bg-clip-text text-transparent">
            Get in Touch
          </h1>
          <p className="text-gray-600 text-lg mt-4 max-w-2xl mx-auto">
            Have questions, feedback, or need assistance? 
            Our team is here to help you anytime.
          </p>
        </div>

        {/* Contact Card */}
        <div className="bg-white rounded-2xl shadow-sm p-10 space-y-10 border">

          {/* Email */}
          <div className="flex items-start gap-6">
            <div className="text-3xl">📧</div>
            <div>
              <h3 className="font-semibold text-gray-900 text-xl mb-2">
                Email
              </h3>
              <p className="text-gray-600">
                support@novacart.com
              </p>
            </div>
          </div>

          {/* Phone */}
          <div className="flex items-start gap-6">
            <div className="text-3xl">📞</div>
            <div>
              <h3 className="font-semibold text-gray-900 text-xl mb-2">
                Phone
              </h3>
              <p className="text-gray-600">
                +91 98765 43210
              </p>
            </div>
          </div>

          {/* Address */}
          <div className="flex items-start gap-6">
            <div className="text-3xl">📍</div>
            <div>
              <h3 className="font-semibold text-gray-900 text-xl mb-2">
                Office Address
              </h3>
              <p className="text-gray-600 leading-6">
                123 Innovation Street <br />
                Bangalore, Karnataka <br />
                India
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}