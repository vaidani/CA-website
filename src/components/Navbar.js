import { Link } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-gray-900 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center h-20 relative">
        <Link to="/" className="flex items-center h-20">
          <img
            src="/images/vins.jpeg"  // absolute path from public folder root
            alt="Vins Logo"
            style={{
              height: 60,
              width: "auto",
              borderRadius: "10px",
              marginRight: "18px",
              display: "block"
            }}
          />
          <span className="font-bold text-blue-400" style={{ fontSize: 30, lineHeight: "1.15" }}>
            Vins Corporate Services LLP
          </span>
        </Link>

        {/* Navbar links - NO dropdown */}
        <div className="hidden md:flex space-x-8 items-center">
          <Link to="/" className="hover:text-blue-400" style={{ fontSize: 24 }}>Home</Link>
          <Link to="/services" className="hover:text-blue-400" style={{ fontSize: 24 }}>Services</Link>
          <Link to="/about" className="hover:text-blue-400" style={{ fontSize: 24 }}>About</Link>
          <Link to="/contact" className="hover:text-blue-400" style={{ fontSize: 24 }}>Contact</Link>
        </div>

        {/* Add below for mobile */}
        <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
          <span style={{ fontSize: 24 }}>☰</span>
        </button>
        {menuOpen && (
          <div className="absolute right-3 top-16 bg-gray-900 shadow-lg rounded flex flex-col p-3 w-48 border md:hidden">
             <Link to="/" onClick={() => setMenuOpen(false)} className="hover:text-blue-400 mb-2" style={{ fontSize: 20 }}>Home</Link>
             <Link to="/services" onClick={() => setMenuOpen(false)} className="hover:text-blue-400 mb-2" style={{ fontSize: 20 }}>Services</Link>
             <Link to="/about" onClick={() => setMenuOpen(false)} className="hover:text-blue-400 mb-2" style={{ fontSize: 20 }}>About</Link>
             <Link to="/contact" onClick={() => setMenuOpen(false)} className="hover:text-blue-400" style={{ fontSize: 20 }}>Contact</Link>
          </div>
        )}
      </div>
    </nav>
  );
}
