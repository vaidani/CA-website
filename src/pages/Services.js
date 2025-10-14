import React from "react";

export default function Services() {
  const headings = [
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
    <div
      className="bg-blue-900 border-2 border-white rounded-lg shadow-md p-4 max-w-md mx-auto grid grid-cols-1 sm:grid-cols-2 gap-3"
      style={{
        minWidth: "260px",
      }}
    >
      {headings.map((heading, i) => (
        <div
          key={i}
          className="bg-blue-800 rounded shadow flex items-center justify-center min-h-[56px] text-sm text-white font-bold uppercase tracking-wide text-center transition"
          style={{
            border: "2px solid #3b82f6",
            letterSpacing: ".04em",
            fontSize: "1rem",
          }}
        >
          {heading}
        </div>
      ))}
    </div>
  );
}
