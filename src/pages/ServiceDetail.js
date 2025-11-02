
import React from "react";
import { FaBookOpen } from "react-icons/fa";
import { motion } from "framer-motion";

const colors = [
  "#f25a5a",   // TOP
  "#43a047",   // RIGHT
  "#fbc02d",   // BOTTOM
  "#1e88e5",   // LEFT
];

const overview = [
  "Corporate Services establish a robust legal and operational base for new businesses.",
  "Our incorporation solutions ensure a quick, compliant start for every client.",
  "GST audits deliver risk-free tax compliance and clarity in financial management.",
  "Advisory support keeps you ahead of changes in regulations and compliance needs.",
  "We build custom governance frameworks for operational transparency and accountability.",
  "Restructuring advice turns challenges into growth opportunities for your entity.",
  "Access to clear and simple guidance throughout licensing and approvals.",
  "Our team specializes in regulatory research and ongoing industry updates.",
  "We optimize company structure to match market demands and stakeholder needs.",
  "Corporate Services transform legal certainty into lasting business success."
];

const CENTER_LABEL = "Corporate Services";
const outerLabels = [
  "Company Incorporation",
  "GST Audit & Compliance Review",
  "Advisory & Compliance Support",
  "Governance & Restructuring"
];

export default function CorporateServicesDetail() {
  const pointsRadius = 160;
  const centerRadius = 95;
  const pointCircleSize = 92;
  const positions = [
    { x: 0, y: -pointsRadius },
    { x: pointsRadius, y: 0 },
    { x: 0, y: pointsRadius },
    { x: -pointsRadius, y: 0 }
  ];
  const containerVariants = {
    hidden: { opacity: 0, scale: 0.93 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { staggerChildren: 0.16 },
    }
  };
  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 30 },
    visible: { opacity: 1, scale: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col md:flex-row items-center justify-center pt-10 pb-10 px-6">
      <div className="md:w-2/5 w-full flex flex-col items-start justify-center mb-8 md:mb-0 pr-8">
        <h1 className="text-3xl font-bold text-white mb-6 tracking-wide">Corporate Services</h1>
        <ul className="space-y-5">
          {overview.map((point, i) => (
            <li key={i} className="flex items-start text-base font-semibold text-white">
              <span style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                background: "#3a4260",
                borderRadius: "50%",
                width: "2rem", height: "2rem",
                marginRight: "14px"
              }}>
                <FaBookOpen color="#fff" size={17}/>
              </span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
      <motion.div
        className="md:w-3/5 w-full flex items-center justify-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="relative" style={{ width: 440, height: 440 }}>
          <motion.div
            className="absolute left-1/2 top-1/2 flex justify-center items-center bg-cyan-500 text-white font-bold rounded-full shadow-xl"
            style={{
              width: centerRadius * 2,
              height: centerRadius * 2,
              fontSize: "1.25rem",
              border: "5px solid #fff",
              transform: "translate(-50%, -50%)",
              zIndex: 2,
              textAlign: "center"
            }}
            variants={itemVariants}
            transition={{ duration: 0.36 }}
          >
            {CENTER_LABEL}
          </motion.div>
          {outerLabels.map((point, i) => {
            const { x, y } = positions[i];
            return (
              <React.Fragment key={i}>
                <svg
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    zIndex: 1,
                    pointerEvents: "none"
                  }}
                  width={220}
                  height={220}
                >
                  <line
                    x1={110}
                    y1={110}
                    x2={110 + x}
                    y2={110 + y}
                    stroke="#e0eafc"
                    strokeWidth={3}
                  />
                </svg>
                <motion.div
                  className="absolute flex items-center justify-center font-bold rounded-full shadow-xl text-center"
                  style={{
                    width: pointCircleSize,
                    height: pointCircleSize,
                    background: colors[i],
                    left: `calc(50% + ${x}px)`,
                    top: `calc(50% + ${y}px)`,
                    color: "#fff",
                    fontSize: "1.08rem",
                    border: "5px solid #fff",
                    transform: "translate(-50%, -50%)",
                    zIndex: 3,
                    textAlign: "center",
                    padding: "10px",
                  }}
                  variants={itemVariants}
                  transition={{ duration: 0.5 + i * 0.14 }}
                >
                  {point}
                </motion.div>
              </React.Fragment>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}





