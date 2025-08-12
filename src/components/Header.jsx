import { Link, useLocation } from "react-router-dom";
import { useState } from "react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14 sm:h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img
              src="/logo.png"
              alt="TechMintLab"
              className="h-6 sm:h-8 lg:h-10 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6 lg:space-x-8">
            <Link
              to="/"
              className={`font-medium text-sm lg:text-base transition-colors ${
                isActive("/")
                  ? "text-coral-500"
                  : "text-gray-700 hover:text-coral-500"
              }`}
            >
              Home
            </Link>
            <a
              href="#services"
              className="text-gray-700 hover:text-coral-500 font-medium text-sm lg:text-base transition-colors"
            >
              Services
            </a>
            <a
              href="#about"
              className="text-gray-700 hover:text-coral-500 font-medium text-sm lg:text-base transition-colors"
            >
              About
            </a>
            <Link
              to="/portfolio"
              className={`font-medium text-sm lg:text-base transition-colors ${
                isActive("/portfolio")
                  ? "text-coral-500"
                  : "text-gray-700 hover:text-coral-500"
              }`}
            >
              Portfolio
            </Link>
            <a
              href="#videos"
              className="text-gray-700 hover:text-coral-500 font-medium text-sm lg:text-base transition-colors"
            >
              Videos
            </a>
            <a
              href="#contact"
              className="text-gray-700 hover:text-coral-500 font-medium text-sm lg:text-base transition-colors"
            >
              Contact Us
            </a>
          </nav>

          {/* Contact Us Button */}
          <div className="hidden md:block">
            <button className="bg-coral-500 text-white px-6 lg:px-8 py-2 lg:py-3 rounded-full font-medium hover:bg-coral-600 transition-colors text-sm lg:text-base">
              Contact Us Now
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-1 sm:p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg
              className="w-5 h-5 sm:w-6 sm:h-6 text-gray-700"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-4 pt-3 pb-6 space-y-1 sm:space-y-2 bg-white border-t border-gray-200">
              <Link
                to="/"
                className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                  isActive("/")
                    ? "text-coral-500 bg-coral-50"
                    : "text-gray-700 hover:text-coral-500 hover:bg-gray-50"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <a
                href="#services"
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-coral-500 hover:bg-gray-50 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Services
              </a>
              <a
                href="#about"
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-coral-500 hover:bg-gray-50 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </a>
              <Link
                to="/portfolio"
                className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                  isActive("/portfolio")
                    ? "text-coral-500 bg-coral-50"
                    : "text-gray-700 hover:text-coral-500 hover:bg-gray-50"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Portfolio
              </Link>
              <a
                href="#videos"
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-coral-500 hover:bg-gray-50 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Videos
              </a>
              <a
                href="#contact"
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-coral-500 hover:bg-gray-50 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact Us
              </a>
              <button className="w-full mt-3 sm:mt-4 bg-coral-500 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-full font-medium hover:bg-coral-600 transition-colors text-sm sm:text-base">
                Contact Us Now
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
