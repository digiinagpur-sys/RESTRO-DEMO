export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">

      {/* Navbar */}
      <header className="fixed top-0 left-0 w-full bg-black/80 backdrop-blur-md z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">

          <h1 className="text-3xl font-bold text-yellow-400">
            Royal Restaurant
          </h1>

          <nav className="hidden md:flex gap-8 text-lg">
            <a href="#">Home</a>
            <a href="#">Menu</a>
            <a href="#">About</a>
            <a href="#">Gallery</a>
            <a href="#">Contact</a>
          </nav>

          <button className="bg-yellow-500 text-black px-5 py-2 rounded-full font-semibold hover:bg-yellow-400 transition">
            Book Table
          </button>

        </div>
      </header>

      {/* Hero Section */}
<section
  className="h-screen bg-cover bg-center flex items-center justify-center text-center"
  style={{
    backgroundImage:
      "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600')",
  }}
>
  <div className="bg-black/60 p-10 rounded-2xl max-w-3xl">

    <h2 className="text-6xl font-bold text-yellow-400 mb-6">
      Welcome to Royal Restaurant
    </h2>

    <p className="text-xl text-gray-200 mb-8">
      Experience unforgettable dining with delicious cuisine,
      elegant ambience, and exceptional hospitality.
    </p>

    <div className="flex justify-center gap-4">

      <button className="bg-yellow-500 text-black px-8 py-3 rounded-full font-bold hover:bg-yellow-400 transition">
        Reserve a Table
      </button>

      <button className="border-2 border-white px-8 py-3 rounded-full font-bold hover:bg-white hover:text-black transition">
        View Menu
      </button>

    </div>

  </div>
</section>
{/* Featured Menu */}
<section className="py-20 bg-gray-100 text-black">
  <div className="max-w-7xl mx-auto px-6">

    <h2 className="text-5xl font-bold text-center mb-4">
      Our Signature Menu
    </h2>

    <p className="text-center text-gray-600 mb-12">
      Fresh ingredients • Authentic flavors • Beautiful presentation
    </p>

    <div className="grid md:grid-cols-3 gap-8">

      <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition">
        <img
          src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800"
          alt="Pizza"
          className="w-full h-64 object-cover"
        />
        <div className="p-6">
          <h3 className="text-2xl font-bold">Margherita Pizza</h3>
          <p className="text-gray-600 mt-2">
            Fresh mozzarella, basil, tomato sauce.
          </p>
          <p className="text-yellow-600 font-bold mt-4">₹499</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition">
        <img
          src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800"
          alt="Burger"
          className="w-full h-64 object-cover"
        />
        <div className="p-6">
          <h3 className="text-2xl font-bold">Classic Burger</h3>
          <p className="text-gray-600 mt-2">
            Grilled patty with cheese and fresh vegetables.
          </p>
          <p className="text-yellow-600 font-bold mt-4">₹349</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition">
        <img
          src="https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800"
          alt="Pasta"
          className="w-full h-64 object-cover"
        />
        <div className="p-6">
          <h3 className="text-2xl font-bold">Creamy Pasta</h3>
          <p className="text-gray-600 mt-2">
            Rich Alfredo sauce with herbs and parmesan.
          </p>
          <p className="text-yellow-600 font-bold mt-4">₹399</p>
        </div>
      </div>

    </div>

  </div>
</section>
{/* Why Choose Us */}
<section className="py-20 bg-black text-white">
  <div className="max-w-7xl mx-auto px-6">

    <h2 className="text-5xl font-bold text-center text-yellow-400 mb-4">
      Why Choose Us
    </h2>

    <p className="text-center text-gray-300 mb-12">
      We believe every meal should be a memorable experience.
    </p>

    <div className="grid md:grid-cols-4 gap-8">

      <div className="bg-gray-900 p-8 rounded-2xl text-center hover:bg-yellow-500 hover:text-black transition">
        <div className="text-5xl mb-4">🍴</div>
        <h3 className="text-2xl font-bold mb-2">Fresh Ingredients</h3>
        <p>Only the freshest and highest-quality ingredients are used.</p>
      </div>

      <div className="bg-gray-900 p-8 rounded-2xl text-center hover:bg-yellow-500 hover:text-black transition">
        <div className="text-5xl mb-4">👨‍🍳</div>
        <h3 className="text-2xl font-bold mb-2">Expert Chefs</h3>
        <p>Our experienced chefs prepare every dish with passion.</p>
      </div>

      <div className="bg-gray-900 p-8 rounded-2xl text-center hover:bg-yellow-500 hover:text-black transition">
        <div className="text-5xl mb-4">🚚</div>
        <h3 className="text-2xl font-bold mb-2">Fast Delivery</h3>
        <p>Quick and reliable delivery right to your doorstep.</p>
      </div>

      <div className="bg-gray-900 p-8 rounded-2xl text-center hover:bg-yellow-500 hover:text-black transition">
        <div className="text-5xl mb-4">🏆</div>
        <h3 className="text-2xl font-bold mb-2">Top Rated</h3>
        <p>Trusted by thousands of happy customers every year.</p>
      </div>

    </div>

  </div>
</section>
{/* About Restaurant */}
<section className="py-20 bg-white text-black">
  <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

    <img
      src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1000"
      alt="Restaurant"
      className="rounded-2xl shadow-2xl w-full"
    />

    <div>

      <h2 className="text-5xl font-bold mb-6">
        About Our Restaurant
      </h2>

      <p className="text-gray-700 text-lg leading-8 mb-6">
        Since 2010, Royal Restaurant has been serving delicious dishes
        prepared with fresh ingredients and authentic recipes. Our mission
        is to provide an unforgettable dining experience for every guest.
      </p>

      <div className="grid grid-cols-2 gap-6">

        <div className="bg-yellow-100 p-6 rounded-xl">
          <h3 className="text-4xl font-bold text-yellow-600">15+</h3>
          <p>Years of Experience</p>
        </div>

        <div className="bg-yellow-100 p-6 rounded-xl">
          <h3 className="text-4xl font-bold text-yellow-600">50K+</h3>
          <p>Happy Customers</p>
        </div>

        <div className="bg-yellow-100 p-6 rounded-xl">
          <h3 className="text-4xl font-bold text-yellow-600">100+</h3>
          <p>Signature Dishes</p>
        </div>

        <div className="bg-yellow-100 p-6 rounded-xl">
          <h3 className="text-4xl font-bold text-yellow-600">4.9★</h3>
          <p>Google Rating</p>
        </div>

      </div>

    </div>

  </div>
</section>
{/* Food Gallery */}
<section className="py-20 bg-gray-100">
  <div className="max-w-7xl mx-auto px-6">

    <h2 className="text-5xl font-bold text-center mb-4">
      Food Gallery
    </h2>

    <p className="text-center text-gray-600 mb-12">
      A glimpse of our signature dishes and dining experience.
    </p>

    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">

      <img
        src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800"
        alt="Pizza"
        className="rounded-2xl h-72 w-full object-cover hover:scale-105 transition duration-300 shadow-lg"
      />

      <img
        src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800"
        alt="Burger"
        className="rounded-2xl h-72 w-full object-cover hover:scale-105 transition duration-300 shadow-lg"
      />

      <img
        src="https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800"
        alt="Pasta"
        className="rounded-2xl h-72 w-full object-cover hover:scale-105 transition duration-300 shadow-lg"
      />

      <img
        src="https://images.unsplash.com/photo-1544025162-d76694265947?w=800"
        alt="Steak"
        className="rounded-2xl h-72 w-full object-cover hover:scale-105 transition duration-300 shadow-lg"
      />

      <img
        src="https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800"
        alt="Dessert"
        className="rounded-2xl h-72 w-full object-cover hover:scale-105 transition duration-300 shadow-lg"
      />

      <img
        src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800"
        alt="Coffee"
        className="rounded-2xl h-72 w-full object-cover hover:scale-105 transition duration-300 shadow-lg"
      />

    </div>

  </div>
</section>
{/* Customer Reviews */}
<section className="py-20 bg-black text-white">
  <div className="max-w-7xl mx-auto px-6">

    <h2 className="text-5xl font-bold text-center text-yellow-400 mb-4">
      What Our Customers Say
    </h2>

    <p className="text-center text-gray-300 mb-12">
      Loved by food lovers across the city.
    </p>

    <div className="grid md:grid-cols-3 gap-8">

      <div className="bg-gray-900 p-8 rounded-2xl shadow-lg">
        <div className="text-yellow-400 text-2xl mb-3">★★★★★</div>
        <p className="text-gray-300 mb-6">
          Amazing food, beautiful ambience, and excellent service. Highly recommended!
        </p>
        <h3 className="font-bold text-xl">Rahul Sharma</h3>
        <p className="text-gray-400">Google Review</p>
      </div>

      <div className="bg-gray-900 p-8 rounded-2xl shadow-lg">
        <div className="text-yellow-400 text-2xl mb-3">★★★★★</div>
        <p className="text-gray-300 mb-6">
          One of the best restaurants in town. The pasta and desserts were incredible.
        </p>
        <h3 className="font-bold text-xl">Priya Verma</h3>
        <p className="text-gray-400">Google Review</p>
      </div>

      <div className="bg-gray-900 p-8 rounded-2xl shadow-lg">
        <div className="text-yellow-400 text-2xl mb-3">★★★★★</div>
        <p className="text-gray-300 mb-6">
          Friendly staff, quick service, and delicious meals. We'll definitely visit again.
        </p>
        <h3 className="font-bold text-xl">Amit Patel</h3>
        <p className="text-gray-400">Google Review</p>
      </div>

    </div>

  </div>
</section>
{/* Reserve a Table */}
<section id="reservation" className="py-20 bg-yellow-500 text-black">
  <div className="max-w-3xl mx-auto px-6">

    <h2 className="text-5xl font-bold text-center mb-4">
      Reserve Your Table
    </h2>

    <p className="text-center mb-10">
      Book your dining experience in just a few clicks.
    </p>

    <form className="bg-white rounded-2xl p-8 shadow-2xl space-y-6">

      <input
        type="text"
        placeholder="Full Name"
        className="w-full border rounded-lg p-4"
      />

      <input
        type="tel"
        placeholder="Phone Number"
        className="w-full border rounded-lg p-4"
      />

      <div className="grid md:grid-cols-2 gap-4">

        <input
          type="date"
          className="border rounded-lg p-4"
        />

        <input
          type="time"
          className="border rounded-lg p-4"
        />

      </div>

      <select className="w-full border rounded-lg p-4">
        <option>1 Guest</option>
        <option>2 Guests</option>
        <option>3 Guests</option>
        <option>4 Guests</option>
        <option>5 Guests</option>
        <option>6+ Guests</option>
      </select>

      <button
        type="submit"
        className="w-full bg-black text-white py-4 rounded-lg font-bold hover:bg-gray-800 transition"
      >
        Reserve Table
      </button>

    </form>

  </div>
</section>
{/* Google Maps */}
<section className="py-20 bg-white">
  <div className="max-w-7xl mx-auto px-6">

    <h2 className="text-5xl font-bold text-center mb-4">
      Visit Our Restaurant
    </h2>

    <p className="text-center text-gray-600 mb-10">
      We look forward to serving you. Find us on the map below.
    </p>

    <div className="rounded-2xl overflow-hidden shadow-2xl">

      <iframe
        src="https://www.google.com/maps?q=Nagpur,Maharashtra&output=embed"
        width="100%"
        height="450"
        style={{ border: 0 }}
        loading="lazy"
        allowFullScreen
      ></iframe>

    </div>

  </div>
</section>
{/* Contact Section */}
<section id="contact" className="py-20 bg-black text-white">
  <div className="max-w-7xl mx-auto px-6">

    <h2 className="text-5xl font-bold text-center text-yellow-400 mb-4">
      Contact Us
    </h2>

    <p className="text-center text-gray-300 mb-12">
      We'd love to hear from you. Visit us or get in touch today.
    </p>

    <div className="grid md:grid-cols-4 gap-8">

      <div className="bg-gray-900 p-8 rounded-2xl text-center">
        <div className="text-5xl mb-4">📍</div>
        <h3 className="text-2xl font-bold mb-2">Address</h3>
        <p>123 Main Road,<br />Nagpur, Maharashtra</p>
      </div>

      <div className="bg-gray-900 p-8 rounded-2xl text-center">
        <div className="text-5xl mb-4">📞</div>
        <h3 className="text-2xl font-bold mb-2">Phone</h3>
        <p>+91 98765 43210</p>
      </div>

      <div className="bg-gray-900 p-8 rounded-2xl text-center">
        <div className="text-5xl mb-4">📧</div>
        <h3 className="text-2xl font-bold mb-2">Email</h3>
        <p>info@royalrestaurant.com</p>
      </div>

      <div className="bg-gray-900 p-8 rounded-2xl text-center">
        <div className="text-5xl mb-4">🕒</div>
        <h3 className="text-2xl font-bold mb-2">Opening Hours</h3>
        <p>10:00 AM – 11:00 PM</p>
      </div>

    </div>

  </div>
</section>
{/* Footer */}
<footer className="bg-gray-950 text-gray-300 py-10">
  <div className="max-w-7xl mx-auto px-6">

    <div className="flex flex-col md:flex-row justify-between items-center">

      <div>
        <h2 className="text-3xl font-bold text-yellow-400">
          Royal Restaurant
        </h2>
        <p className="mt-2">
          Fine Dining • Great Taste • Memorable Moments
        </p>
      </div>

      <div className="flex gap-6 mt-6 md:mt-0">
        <a href="#">Home</a>
        <a href="#">Menu</a>
        <a href="#">Gallery</a>
        <a href="#">Contact</a>
      </div>

    </div>

    <hr className="my-8 border-gray-700" />

    <p className="text-center">
      © 2026 Royal Restaurant. All Rights Reserved.
    </p>

  </div>
</footer>
    </main>
  );
}