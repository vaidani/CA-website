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
    "Software Accounting Packages" // The 9th item, shown alone, centered
  ];

  return (
    <nav className="bg-gray-900 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center h-20 relative">
        <Link to="/" className="flex items-center h-20">
          <img
            src="/images/vins.jpeg"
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

        <div className="hidden md:flex space-x-8 items-center">
          <Link to="/" className="hover:text-blue-400" style={{ fontSize: 24 }}>Home</Link>
          <div
            className="group relative"
            onMouseEnter={() => setIsServicesOpen(true)}
            onMouseLeave={() => setIsServicesOpen(false)}
          >
            <button className="hover:text-blue-400" style={{ fontSize: 24 }}>Services ▾</button>
            {isServicesOpen && (
              <div
                className="absolute right-0 top-full mt-2 bg-blue-900 text-white shadow-xl rounded-lg py-3 px-4 border-2 border-white z-50"
                style={{
                  minWidth: "600px",
                  width: "auto"
                }}
              >
                {/* First row: 4 items */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    gap: "10px",
                    justifyContent: "flex-start",
                    marginBottom: "10px"
                  }}
                >
                  {serviceHeadings.slice(0, 4).map((heading, idx) => (
                    <div
                      key={idx}
                      className="bg-blue-800 rounded shadow flex items-center justify-center text-white font-semibold uppercase text-center border border-blue-300"
                      style={{
                        width: "135px",
                        minHeight: "48px",
                        fontSize: 14,
                        letterSpacing: ".025em"
                      }}
                    >
                      {heading}
                    </div>
                  ))}
                </div>
                {/* Second row: next 4 */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    gap: "10px",
                    justifyContent: "flex-start",
                    marginBottom: "10px"
                  }}
                >
                  {serviceHeadings.slice(4, 8).map((heading, idx) => (
                    <div
                      key={4 + idx}
                      className="bg-blue-800 rounded shadow flex items-center justify-center text-white font-semibold uppercase text-center border border-blue-300"
                      style={{
                        width: "135px",
                        minHeight: "48px",
                        fontSize: 14,
                        letterSpacing: ".025em"
                      }}
                    >
                      {heading}
                    </div>
                  ))}
                </div>
                {/* Third row: last 1 (centered using a spacer) */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    gap: "10px",
                    justifyContent: "center"
                  }}
                >
                  <div
                    className="bg-blue-800 rounded shadow flex items-center justify-center text-white font-semibold uppercase text-center border border-blue-300"
                    style={{
                      width: "135px",
                      minHeight: "48px",
                      fontSize: 14,
                      letterSpacing: ".025em"
                    }}
                  >
                    {serviceHeadings[8]}
                  </div>
                </div>
              </div>
            )}
          </div>
          <Link to="/about" className="hover:text-blue-400" style={{ fontSize: 24 }}>About</Link>
          <Link to="/contact" className="hover:text-blue-400" style={{ fontSize: 24 }}>Contact</Link>
        </div>
      </div>
    </nav>
  );
}
















   

