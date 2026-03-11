function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-600 to-indigo-700 text-white flex items-center">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
        
        <div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Fast & Reliable Appliance Repair
          </h1>
          <p className="text-lg mb-6">
            AC, Fridge, Washing Machine & all home appliances repaired at your doorstep.
          </p>
          <a
            href="/book"
            className="bg-white text-blue-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition"
          >
            Book Now
          </a>
        </div>

        <div className="hidden md:block">
          <img
            src="https://images.unsplash.com/photo-1581578731548-c64695cc6952"
            alt="Repair"
            className="rounded-xl shadow-lg"
          />
        </div>
      </div>
    </div>
  );
}

export default Home;