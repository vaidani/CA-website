import { useNavigate } from "react-router-dom";
import { FaWhatsapp, FaEnvelope, FaPhone } from 'react-icons/fa';

export default function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="bg-blue-900 text-white pt-4 pb-0 relative z-20">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4 md:gap-7 pb-3">
        {/* About Company */}
        <div className="mr-8">
          <h4 className="font-bold mb-2 text-base md:text-lg">
            About Vins Corporate Services LLP
          </h4>
          <p style={{ fontSize: 16, lineHeight: "1.6" }}>
            Established 11 Nov 2020, Hyderabad, Telangana, LLPIN: AAU-6666.<br />
          </p>
        </div>
        {/* Services */}
        <div>
          <h4 className="font-bold mb-2 text-base md:text-lg">
            Our Services
          </h4>
          <ul className="text-sm md:text-base space-y-1">
            <li>Corporate Services</li>
            <li>Corporate Financial Services</li>
            <li>Financial Services</li>
            <li>Legal Services</li>
            <li>Mergers & Acquisitions</li>
            <li>Virtual CFO Services</li>
            <li>Payroll Services</li>
            <li>HR Services</li>
            <li>Software Accounting Packages</li>
          </ul>
        </div>
        {/* Connect With Us */}
        <div className="flex flex-col items-center">
          <h4 className="font-bold mb-2 text-white text-center" style={{ fontSize: 18 }}>
            Connect With Us
          </h4>
          <div className="flex items-center justify-center gap-3 my-2">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded bg-blue-800">
              <FaPhone size={16} color="#fff" />
            </span>
            <span className="inline-flex items-center justify-center w-8 h-8 rounded bg-blue-800">
              <FaEnvelope size={16} color="#fff" />
            </span>
            <span className="inline-flex items-center justify-center w-8 h-8 rounded bg-blue-800">
              <FaWhatsapp size={16} color="#fff" />
            </span>
          </div>
          <button
            onClick={() => navigate("/contact")}
            className="mt-2 px-6 py-1.5 bg-black text-white rounded hover:bg-gray-900 font-medium"
            style={{ fontSize: 18 }}
          >
            Contact
          </button>
        </div>
        {/* Quick Links pure black boxes */}
        <div className="flex flex-col items-center">
          <h4 className="font-bold mb-2 text-white text-center" style={{ fontSize: 18 }}>
            Quick Links
          </h4>
          <ul style={{ fontSize: 16}} className="flex flex-col space-y-2 items-center">
            {[
              { name: "Home", route: "/" },
              { name: "Services", route: "/services" },
              { name: "About", route: "/about" },
              { name: "Contact", route: "/contact" }
            ].map(link => (
              <li key={link.name}>
                <button
                  className="text-white font-normal hover:text-blue-200 transition"
                  style={{
                    background: "#000",
                    border: "none",
                    padding: "7px 20px",
                    borderRadius: "8px",
                    margin: "0 0.5rem",
                    textDecoration: "none",
                    fontFamily: "inherit",
                    cursor: "pointer",
                    fontSize: 16
                  }}
                  onClick={() => navigate(link.route)}
                >
                  {link.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
        {/* Location */}
        <div className="ml-12">
          <h4 className="font-bold mb-2" style={{ fontSize: 18 }}>
            Our Presence
          </h4>
          <p style={{ fontSize: 16, lineHeight: "1.6" }}>
            Flat No:203, IInd Floor, Parkavenue Apts,Matrixhomes Street No:1,
             Patrika Nagar,Hi Tech City, Madhapur,Hyderabad, 500081.
          </p>
        </div>
      </div>
      <div className="bg-black py-4">
        <p style={{ fontSize: 18 }} className="text-center text-white-200">
          © 2025 Vins Corporate Services LLP. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
























