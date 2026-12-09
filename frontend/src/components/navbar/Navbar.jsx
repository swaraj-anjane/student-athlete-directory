import { Link } from "react-router-dom";
import { useState } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      {" "}
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-blue-700">
          AthleteHub
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <a
            href="/"
            className="text-gray-700 hover:text-blue-600"
            onClick={() => setMenuOpen(false)}>
            Home
          </a>

          <a href="/#athletes" className="text-gray-700 hover:text-blue-600">
            Athletes
          </a>

          <a href="/#about" className="text-gray-700 hover:text-blue-600">
            About
          </a>
        </div>

        <button
          onClick={() => {
            document.getElementById("athletes")?.scrollIntoView({
              behavior: "smooth",
            });
          }}
          className="hidden md:block bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700">
          Explore Athletes
        </button>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-2xl text-gray-700">
          ☰
        </button>
      </div>
      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="md:hidden flex flex-col gap-4 px-6 pb-5">
          <a
            href="/"
            className="text-gray-700 hover:text-blue-600"
            onClick={() => setMenuOpen(false)}>
            Home
          </a>

          <a
            href="/#athletes"
            className="text-gray-700 hover:text-blue-600"
            onClick={() => setMenuOpen(false)}>
            Athletes
          </a>

          <a
            href="/#about"
            className="text-gray-700 hover:text-blue-600"
            onClick={() => setMenuOpen(false)}>
            About
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
