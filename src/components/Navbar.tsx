import { NavLink } from "react-router-dom";
import { useState } from "react";

function Navbar() {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md fixed top-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">

        {/* LOGO */}
        <NavLink to="/" className="flex items-center">
          <img 
            src="src/assets/images/logocm.png"
            alt="Logo Cash Moov"
            className="w-40 md:w-48 h-auto"
          />
        </NavLink>

        {/* MENU DESKTOP */}
        <div className="hidden md:flex items-center gap-8 text-gray-700 font-medium">

          <NavLink to="/" className="hover:text-[#2A4793] transition">
            Accueil
          </NavLink>

          {/* DROPDOWN DESKTOP */}
          <div 
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button className="hover:text-[#2A4793] transition">
              Nos Services
            </button>

            {servicesOpen && (
              <div className="absolute left-0 mt-2 w-48 bg-white border border-gray-100 shadow-lg rounded-md py-2">
                <NavLink 
                  to="/services-particuliers"
                  className="block px-4 py-2 hover:bg-gray-100"
                >
                  Particuliers
                </NavLink>

                <div className="border-b my-1"></div>

                <NavLink 
                  to="/services-entreprises"
                  className="block px-4 py-2 hover:bg-gray-100"
                >
                  Entreprises
                </NavLink>
              </div>
            )}
          </div>

          <NavLink to="/notre-reseau" className="hover:text-[#2A4793] transition">
            Notre Réseau
          </NavLink>

          <NavLink to="/contact" className="hover:text-[#2A4793] transition">
            Contact
          </NavLink>
        </div>

        {/* BURGER MENU */}
        <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
          <svg 
            className="w-7 h-7 text-gray-700"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d={
                menuOpen 
                  ? "M6 18L18 6M6 6l12 12" 
                  : "M4 6h16M4 12h16M4 18h16"
              }
            />
          </svg>
        </button>
      </div>

      {/* MENU MOBILE */}
      {menuOpen && (
        <div className="md:hidden flex flex-col items-center gap-4 pb-4 text-gray-700 font-medium">

          <NavLink to="/" onClick={() => setMenuOpen(false)}>
            Accueil
          </NavLink>

          {/* DROPDOWN MOBILE */}
          <div className="w-full flex flex-col items-center">
            <button 
              onClick={() => setServicesOpen(!servicesOpen)}
              className="hover:text-[#2A4793] transition"
            >
              Nos Services
            </button>

            {servicesOpen && (
              <div className="w-56 mt-2 bg-white border border-gray-100 shadow-lg rounded-md py-2">
                <NavLink 
                  to="/services-particuliers"
                  onClick={() => setMenuOpen(false)}
                  className="block px-4 py-2 hover:bg-gray-100"
                >
                  Particuliers
                </NavLink>

                <NavLink 
                  to="/services-entreprises"
                  onClick={() => setMenuOpen(false)}
                  className="block px-4 py-2 hover:bg-gray-100"
                >
                  Entreprises
                </NavLink>
              </div>
            )}
          </div>

          <NavLink to="/notre-reseau" onClick={() => setMenuOpen(false)}>
            Notre Réseau
          </NavLink>

          <NavLink to="/contact" onClick={() => setMenuOpen(false)}>
            Contact
          </NavLink>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
