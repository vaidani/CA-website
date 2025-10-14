import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  const serviceHeadings = [
    "Corporate Services",
    "Corporate Financial Services",
    "Financial Services",
    "Legal Services",
    "Mergers & Acquisitions",
    "Virtual CFO Services",
    "Payroll Services",
    "HR Services",
    "Software Accounting Packages with Related Services"
  ];

  return (
    <nav className="bg-gray-900 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center h-20 relative">
        <Link to="/" className="flex items-center h-20">
          <img
            src="/images/vins.jpeg"
            alt="Vins Logo"
            style={{
              height: 60, // Make the logo taller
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

        <div className="hidden md:flex space-x-8 items-center">
          <Link to="/" className="hover:text-blue-400" style={{ fontSize: 30 }}>Home</Link>
          <div
            className="group relative"
            onMouseEnter={() => setIsServicesOpen(true)}
            onMouseLeave={() => setIsServicesOpen(false)}
          >
            <button className="hover:text-blue-400" style={{ fontSize: 30 }}>Services ▾</button>
            {isServicesOpen && (
              <div
                className="absolute left-1/2 -translate-x-1/2 top-full mt-2 bg-blue-900 text-white shadow-xl rounded-lg py-3 px-4 border-2 border-white z-50"
                style={{
                  minWidth: "300px",
                  width: "320px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                  alignItems: "center"
                }}
              >
                {serviceHeadings.map((heading, idx) => (
                  <div
                    key={idx}
                    className="bg-blue-800 rounded shadow flex items-center justify-center text-white font-semibold uppercase text-center border border-blue-300"
                    style={{
                      width: "97%",
                      minHeight: "54px",
                      fontSize: 20,
                      letterSpacing: ".03em",
                      margin: "0 auto"
                    }}
                  >
                    {heading}
                  </div>
                ))}
              </div>
            )}
          </div>
          <Link to="/about" className="hover:text-blue-400" style={{ fontSize: 30 }}>About</Link>
          <Link to="/contact" className="hover:text-blue-400" style={{ fontSize: 30 }}>Contact</Link>
        </div>
      </div>
    </nav>
  );
}












   

