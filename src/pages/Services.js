import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

// Service data
const services = [
  {
    heading: "Corporate Services",
    icon: "/images/1.png",
    paragraph:
      "End-to-end company incorporation and compliance support for seamless business operations.",
  },
  {
    heading: "Corporate Financial Services",
    icon: "/images/2.png",
    paragraph:
      "Comprehensive audits and assurance services for financial transparency and growth.",
  },
  {
    heading: "Financial Services",
    icon: "/images/3.png",
    paragraph:
      "Expert guidance in audits, investments, and digital payments for financial success.",
  },
  {
    heading: "Legal Services",
    icon: "/images/4.png",
    paragraph:
      "Professional legal advisory, documentation, and dispute resolution for your business.",
  },
  {
    heading: "Mergers & Acquisitions",
    icon: "/images/5.png",
    paragraph:
      "Streamlined M&A support from due diligence to post-merger integration strategies.",
  },
  {
    heading: "Virtual CFO Services",
    icon: "/images/6.png",
    paragraph:
      "Strategic planning and financial oversight solutions customized for your growth.",
  },
  {
    heading: "Payroll Services",
    icon: "/images/7.png",
    paragraph:
      "Customized payroll administration and compliance for hassle-free employee management.",
  },
  {
    heading: "HR Services",
    icon: "/images/8.png",
    paragraph:
      "Efficient HR solutions for record-keeping, policy design, and grievance management.",
  },
  {
    heading: "Software Accounting Packages",
    icon: "/images/9.png",
    paragraph:
      "Ready-made and custom ERP solutions for integrated and effective accounting workflows.",
  },
];

const servicePoints = {
  "Corporate Services": [
    "Company Registration",
    "Compliance Management",
    "Annual Filing",
    "Secretarial Services",
  ],
  "Corporate Financial Services": [
    "Audit & Assurance",
    "Financial Reporting",
    "Internal Controls",
    "Growth Consulting",
  ],
  "Financial Services": [
    "Investment Advisory",
    "Tax Planning",
    "Digital Payments",
    "Fund Management",
  ],
  "Legal Services": [
    "Legal Documentation",
    "Business Agreements",
    "Litigation Support",
    "Dispute Resolution",
  ],
  "Mergers & Acquisitions": [
    "Due Diligence",
    "Valuation",
    "Deal Structuring",
    "Integration Support",
  ],
  "Virtual CFO Services": [
    "Strategic Planning",
    "Budgeting & Forecasting",
    "Financial Oversight",
    "Performance Analysis",
  ],
  "Payroll Services": [
    "Payroll Processing",
    "Statutory Compliance",
    "Salary Structuring",
    "HR Integration",
  ],
  "HR Services": [
    "Recruitment Support",
    "HR Policy Design",
    "Employee Grievances",
    "Attendance Tracking",
  ],
  "Software Accounting Packages": [
    "ERP Implementation",
    "Custom Accounting Solutions",
    "Integration Services",
    "Support & Training",
  ],
}; // ✅ FIXED: this should end with }, not ];

const Caret = ({ open }) => (
  <span
    style={{
      marginLeft: 6,
      fontSize: "0.55em",
      color: "#fff",
      userSelect: "none",
      fontWeight: "bold",
      lineHeight: "1",
      transition: "transform 0.2s",
      display: "inline-block",
    }}
  >
    {open ? "▲" : "▼"}
  </span>
);

function ServicesAccordion() {
  const [open, setOpen] = useState(null);
  return (
    <div style={{ width: "100%", maxWidth: "360px" }}>
      {services.map((svc, idx) => (
        <div key={svc.heading} style={{ width: "100%" }}>
          <button
            onClick={() => setOpen(open === idx ? null : idx)}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
              background: "none",
              border: "none",
              color: "white",
              fontSize: "1.1rem",
              fontWeight: 600,
              padding: "8px 0",
              cursor: "pointer",
              letterSpacing: "0.02em",
            }}
          >
            <span style={{ flex: 1, textAlign: "left" }}>{svc.heading}</span>
            <Caret open={open === idx} />
          </button>
          {open === idx && (
            <ul
              style={{
                marginTop: 8,
                marginLeft: 25,
                color: "#2563eb",
                fontSize: "1.05rem",
                fontWeight: 400,
                lineHeight: "1.6",
                listStyleType: "disc",
              }}
            >
              {servicePoints[svc.heading]?.map((point, i) => (
                <li key={i} style={{ padding: "4px 0" }}>
                  {point}
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}

function renderCard(svc, idx, pos) {
  const animationProps =
    pos === "left"
      ? { initial: { opacity: 0, x: -70 }, animate: { opacity: 1, x: 0 } }
      : pos === "right"
      ? { initial: { opacity: 0, x: 70 }, animate: { opacity: 1, x: 0 } }
      : { initial: { opacity: 0 }, animate: { opacity: 1 } };

  return (
    <motion.div
      key={svc.heading}
      {...animationProps}
      transition={{ duration: 0.45, delay: idx * 0.13 }}
      className="group transition-all duration-300 rounded-xl shadow-md border-2 border-blue-900 bg-white flex flex-col items-center relative overflow-hidden"
      style={{
        minHeight: "295px",
        maxHeight: "295px",
        minWidth: "260px",
        maxWidth: "260px",
        width: "100%",
        justifyContent: "space-between",
        boxSizing: "border-box",
        padding: "24px 16px",
        position: "relative",
      }}
    >
      <img
        src={svc.icon}
        alt={svc.heading + " icon"}
        style={{
          width: "58px",
          height: "58px",
          objectFit: "contain",
          marginBottom: "8px",
          borderRadius: "8px",
          background: "#f3f4f6",
        }}
      />
      <div className="w-full text-center font-bold text-base mb-3 border-b-2 border-black pb-5 uppercase flex items-center justify-center group-hover:text-white">
        {svc.heading}
      </div>
      <div className="w-full text-center flex-1 flex flex-col justify-center items-center mb-4">
        <p className="text-gray-800 group-hover:text-white text-[17px] font-medium transition-colors duration-200">
          {svc.paragraph}
        </p>
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "100%",
          height: "40px",
          background:
            "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.6) 100%)",
          pointerEvents: "none",
          borderBottomLeftRadius: "16px",
          borderBottomRightRadius: "16px",
          zIndex: 1,
        }}
      ></div>
      <style>{`
        .group:hover {
          box-shadow: 0 10px 35px -6px #2a1344, 0 1px 4px 0 #222;
          border-color: #32067a;
          background: #6d28d9 !important;
        }
      `}</style>
    </motion.div>
  );
}

function useIsMobile(threshold = 700) {
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth < threshold : false
  );
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < threshold);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [threshold]);
  return isMobile;
}

export default function Services() {
  const isMobile = useIsMobile(700);
  const rows = [];
  for (let i = 0; i < services.length; i += 3) {
    rows.push(services.slice(i, i + 3));
  }

  return (
    <div style={{ background: "#23272b", minHeight: "100vh" }}>
      <div
        style={{
          background: "#181824",
          padding: "32px 0 16px 0",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          minHeight: 380,
        }}
      >
        <h2
          style={{
            color: "white",
            fontWeight: 800,
            fontSize: "2.2rem",
            letterSpacing: "0.5px",
            marginBottom: "12px",
            textAlign: "center",
          }}
        >
          Our Services
        </h2>
        <div
          style={{
            width: "320px",
            height: "6px",
            background: "#fff",
            borderRadius: "3px",
            marginBottom: "16px",
            marginLeft: "auto",
            marginRight: "auto",
          }}
        ></div>
        <div
          style={{
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            alignItems: "flex-start",
            justifyContent: "center",
            gap: isMobile ? "20px" : "44px",
            width: "100%",
            maxWidth: isMobile ? "98vw" : "980px",
            minHeight: isMobile ? "auto" : 240,
            marginBottom: "16px",
          }}
        >
          <div style={{ flex: 1, display: "flex", justifyContent: isMobile ? "center" : "flex-end" }}>
            <ServicesAccordion />
          </div>
          <div
            style={{
              flex: 1,
              display: "flex",
              justifyContent: isMobile ? "center" : "flex-start",
              marginTop: isMobile ? "0" : "45px",
            }}
          >
            <img
              src="/images/services.png"
              alt="Services"
              style={{
                width: isMobile ? "90vw" : 540,
                maxWidth: "100%",
                borderRadius: 20,
                boxShadow: "0 6px 28px #2a134488",
                objectFit: "cover",
              }}
            />
          </div>
        </div>
      </div>

      <div className="min-h-screen flex flex-col items-center py-8 px-2">
        <h2 className="text-3xl font-extrabold text-white mb-6">
          How Vins Corporate Services Help You?
        </h2>
        <div className="flex flex-col gap-3 w-full max-w-5xl">
          {rows.map((row, rowIdx) => (
            <div className="flex flex-row gap-3 justify-center" key={rowIdx}>
              {row.map((svc, idx) => {
                const pos =
                  idx === 0 ? "left" : idx === 2 ? "right" : "middle";
                return renderCard(svc, rowIdx * 3 + idx, pos);
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}





