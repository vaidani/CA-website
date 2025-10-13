import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  return (
    <nav className="bg-gray-900 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center h-16 relative">
        <Link to="/" className="flex items-center h-16">
          <img
            src="/images/vins.jpeg"
            alt="Vins Logo"
            style={{
              height: "100%",
              width: "auto",
              borderRadius: "6px",
              marginRight: "14px",
              display: "block"
            }}
          />
          <span className="text-2xl font-bold text-blue-400">
            Vins Corporate Services LLP
          </span>
        </Link>

        <div className="hidden md:flex space-x-8 items-center">
          <Link to="/" className="hover:text-blue-400">Home</Link>
          <div
            className="group"
            onMouseEnter={() => setIsServicesOpen(true)}
            onMouseLeave={() => setIsServicesOpen(false)}
          >
            <button className="hover:text-blue-400">Services ▾</button>
            {isServicesOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 bg-blue-900 text-white shadow-xl rounded-lg p-3 w-[1100px] max-w-[99vw] grid grid-cols-5 gap-4 border-2 border-white">
                {/* Corporate Services */}
                <div className="border-b-4 border-white pb-2">
                  <h3 className="font-semibold text-xs mb-1 uppercase tracking-wide">Corporate Services</h3>
                  <ul className="space-y-1 text-[11px]">
                    <li className="flex items-center gap-2 hover:bg-blue-800 rounded px-2 py-1"><span className="text-blue-300 text-sm">➤</span> Company Incorporation</li>
                    <li className="flex items-center gap-2 hover:bg-blue-800 rounded px-2 py-1"><span className="text-blue-300 text-sm">➤</span> GST Audit & Compliance Review</li>
                    <li className="flex items-center gap-2 hover:bg-blue-800 rounded px-2 py-1"><span className="text-blue-300 text-sm">➤</span> Advisory & Compliance Support</li>
                    <li className="flex items-center gap-2 hover:bg-blue-800 rounded px-2 py-1"><span className="text-blue-300 text-sm">➤</span> Governance & Restructuring</li>
                  </ul>
                </div>
                {/* Corporate Financial Services */}
                <div className="border-b-4 border-white pb-2">
                  <h3 className="font-semibold text-xs mb-1 uppercase tracking-wide">Corporate Financial Services</h3>
                  <ul className="space-y-1 text-[11px]">
                    <li className="flex items-center gap-2 hover:bg-blue-800 rounded px-2 py-1"><span className="text-blue-300 text-sm">➤</span> Internal Audit & Tax Audit</li>
                    <li className="flex items-center gap-2 hover:bg-blue-800 rounded px-2 py-1"><span className="text-blue-300 text-sm">➤</span> Forensic & Investigative Audit</li>
                    <li className="flex items-center gap-2 hover:bg-blue-800 rounded px-2 py-1"><span className="text-blue-300 text-sm">➤</span> Management & Operational Audit</li>
                    <li className="flex items-center gap-2 hover:bg-blue-800 rounded px-2 py-1"><span className="text-blue-300 text-sm">➤</span> Financial Reporting & Assurance</li>
                  </ul>
                </div>
                {/* Financial Services */}
                <div className="border-b-4 border-white pb-2">
                  <h3 className="font-semibold text-xs mb-1 uppercase tracking-wide">Financial Services</h3>
                  <ul className="space-y-1 text-[11px]">
                    <li className="flex items-center gap-2 hover:bg-blue-800 rounded px-2 py-1"><span className="text-blue-300 text-sm">➤</span> Bank & Stock Audit</li>
                    <li className="flex items-center gap-2 hover:bg-blue-800 rounded px-2 py-1"><span className="text-blue-300 text-sm">➤</span> Wealth & Investment Advisory</li>
                    <li className="flex items-center gap-2 hover:bg-blue-800 rounded px-2 py-1"><span className="text-blue-300 text-sm">➤</span> Due Diligence Audit</li>
                    <li className="flex items-center gap-2 hover:bg-blue-800 rounded px-2 py-1"><span className="text-blue-300 text-sm">➤</span> Digital Payments & Fintech</li>
                  </ul>
                </div>
                {/* Legal Services */}
                <div className="border-b-4 border-white pb-2">
                  <h3 className="font-semibold text-xs mb-1 uppercase tracking-wide">Legal Services</h3>
                  <ul className="space-y-1 text-[11px]">
                    <li className="flex items-center gap-2 hover:bg-blue-800 rounded px-2 py-1"><span className="text-blue-300 text-sm">➤</span> Legal Documentation & Contracts</li>
                    <li className="flex items-center gap-2 hover:bg-blue-800 rounded px-2 py-1"><span className="text-blue-300 text-sm">➤</span> Regulatory Compliance Advisory</li>
                    <li className="flex items-center gap-2 hover:bg-blue-800 rounded px-2 py-1"><span className="text-blue-300 text-sm">➤</span> Litigation & Dispute Resolution</li>
                    <li className="flex items-center gap-2 hover:bg-blue-800 rounded px-2 py-1"><span className="text-blue-300 text-sm">➤</span> Intellectual Property Support</li>
                  </ul>
                </div>
                {/* Mergers & Acquisitions */}
                <div className="border-b-4 border-white pb-2">
                  <h3 className="font-semibold text-xs mb-1 uppercase tracking-wide">Mergers & Acquisitions</h3>
                  <ul className="space-y-1 text-[11px]">
                    <li className="flex items-center gap-2 hover:bg-blue-800 rounded px-2 py-1"><span className="text-blue-300 text-sm">➤</span> M&A Due Diligence</li>
                    <li className="flex items-center gap-2 hover:bg-blue-800 rounded px-2 py-1"><span className="text-blue-300 text-sm">➤</span> Deal Structuring & Negotiation</li>
                    <li className="flex items-center gap-2 hover:bg-blue-800 rounded px-2 py-1"><span className="text-blue-300 text-sm">➤</span> Regulatory & Legal Compliance</li>
                    <li className="flex items-center gap-2 hover:bg-blue-800 rounded px-2 py-1"><span className="text-blue-300 text-sm">➤</span> Post-Merger Integration</li>
                  </ul>
                </div>
              </div>
            )}
          </div>
          <Link to="/about" className="hover:text-blue-400">About</Link>
          <Link to="/contact" className="hover:text-blue-400">Contact</Link>
        </div>
      </div>
    </nav>
  );
}










   

