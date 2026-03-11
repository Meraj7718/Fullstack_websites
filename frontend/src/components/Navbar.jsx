import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gray-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">RepairPro</h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8">
          <Link to="/" className="hover:text-blue-400">Home</Link>
          <Link to="/services" className="hover:text-blue-400">Services</Link>
          <Link to="/book" className="hover:text-blue-400">Book Service</Link>
        </div>

        {/* Mobile Button */}
        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-gray-800 px-6 py-4 space-y-4">
          <Link to="/" className="block">Home</Link>
          <Link to="/services" className="block">Services</Link>
          <Link to="/book" className="block">Book Service</Link>
        </div>
      )}
    </nav>
  );
}

export default Navbar;