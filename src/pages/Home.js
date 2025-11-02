import { useEffect, useState } from "react";
import { motion } from "framer-motion";

function WhyChooseUs() {
  const benefits = [
    {
      label: "Reliable",
      angle: 270,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M5 13l4 4c1 1 3 1 4 0l7-7" />
          <path d="M9 13c-1-1-1-3 0-4l7-7c1-1 3-1 4 0s1 3 0 4l-7 7c-1 1-3 1-4 0z" />
        </svg>
      ),
    },
    {
      label: "Proficiency",
      angle: 330,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M3 7l9-4 9 4-9 4-9-4z" />
          <path d="M21 10v6a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-6" />
          <path d="M17 21v-6M7 21v-6" />
        </svg>
      ),
    },
    {
      label: "Accuracy",
      angle: 30,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="6" />
          <circle cx="12" cy="12" r="2" />
        </svg>
      ),
    },
    {
      label: "Trust",
      angle: 90,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      ),
    },
    {
      label: "Insights",
      angle: 150,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M4 18V8M9 18V5M15 18v-3M20 18V9" />
        </svg>
      ),
    },
    {
      label: "Knowledge",
      angle: 210,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M3 4a1 1 0 00-1 1v14a1 1 0 001 1h18a1 1 0 001-1V5a1 1 0 00-1-1H3z" />
          <path d="M3 5h18M3 19h18" />
          <path d="M12 5v14" />
        </svg>
      ),
    },
  ];

  const motiveBoxesLeft = [
    { title: "Client Commitment", content: "Dedicated support and personal service for every client relationship." },
    { title: "Regulatory Excellence", content: "Expert compliance, governance, and assurance across all sectors." },
  ];

  const motiveBoxesRight = [
    { title: "Growth Facilitation", content: "Audit, planning, and strategic guidance for confident business growth." },
    { title: "Continuous Support", content: "Providing responsive support and expert advice whenever you need." },
  ];

  const variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
  };

  return (
    <div className="py-16 flex flex-col items-center px-4 bg-white">
      <h2 className="text-4xl font-extrabold mb-12 text-center">Why Choose Us</h2>
      <div className="flex justify-center items-center gap-12 flex-wrap relative min-h-[500px]">
        <svg width="420" height="420" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-0 pointer-events-none">
          {(() => {
            const r = 140;
            const center = { x: 210, y: 210 };
            const points = [270, 330, 30, 90, 150, 210].map((angle) => {
              const rad = (angle * Math.PI) / 180;
              return { x: center.x + r * Math.cos(rad), y: center.y + r * Math.sin(rad) };
            });
            return points.map((start, i) => {
              const end = points[(i + 1) % points.length];
              return <line key={i} x1={start.x} y1={start.y} x2={end.x} y2={end.y} stroke="#222" strokeWidth="5" />;
            });
          })()}
        </svg>

        <motion.div className="flex flex-col gap-6 z-10" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={variants}>
          {motiveBoxesLeft.map((box, idx) => (
            <motion.div
              key={box.title}
              className="bg-gray-900 text-white rounded-lg p-6 shadow-lg w-64 cursor-pointer relative overflow-hidden"
              variants={variants}
              transition={{ delay: idx * 0.25 }}
              whileHover={{ backgroundColor: "#7c3aed", transition: { type: "tween", duration: 1 } }}
            >
              <h3 className="font-extrabold mb-3">{box.title}</h3>
              <p className="font-semibold">{box.content}</p>
            </motion.div>
          ))}
        </motion.div>

        <div className="relative w-[420px] h-[420px] z-10">
          {benefits.map((item, idx) => {
            const r = 140;
            const center = { x: 210, y: 210 };
            const rad = (item.angle * Math.PI) / 180;
            const x = center.x + r * Math.cos(rad) - 54;
            const y = center.y + r * Math.sin(rad) - 54;
            return (
              <motion.div
                key={item.label}
                className="absolute rounded-full w-[108px] h-[108px] flex flex-col items-center justify-center border-4 border-black cursor-pointer bg-[#1a1a22]"
                style={{ left: x, top: y }}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={variants}
                transition={{ delay: idx * 0.25 }}
                whileHover={{ backgroundColor: "#7c3aed", transition: { type: "tween", duration: 1 } }}
              >
                <div className="mb-1">{item.icon}</div>
                <div className="text-base font-bold text-center text-white">{item.label}</div>
              </motion.div>
            );
          })}
        </div>

        <motion.div className="flex flex-col gap-6 z-10" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={variants}>
          {motiveBoxesRight.map((box, idx) => (
            <motion.div
              key={box.title}
              className="bg-gray-900 text-white rounded-lg p-6 shadow-lg w-64 cursor-pointer relative overflow-hidden"
              variants={variants}
              transition={{ delay: idx * 0.25 }}
              whileHover={{ backgroundColor: "#7c3aed", transition: { type: "tween", duration: 1 } }}
            >
              <h3 className="font-extrabold mb-3">{box.title}</h3>
              <p className="font-semibold">{box.content}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

export default function Home() {
  const motivationPoints = [
    "Trust. Expertise. Results.",
    "Personalized guidance—every client is unique.",
    "Fast support, transparent advice.",
    "Excellence in every detail.",
    "Building partnerships, not just transactions.",
    "Your business growth is our mission.",
  ];

  const [sliderIndex, setSliderIndex] = useState(0);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setSliderIndex((i) => (i + 1) % motivationPoints.length), 2500);
    return () => clearTimeout(timer);
  }, [sliderIndex, motivationPoints.length]);

  return (
    <div>
      {/* 1. Welcome Video Section (Responsive Height) */}
      <div
        className="relative w-full overflow-hidden flex flex-col items-center justify-center"
        style={{ height: windowWidth < 700 ? "50vh" : "100vh" }}
      >
        <video src="/videos/pujitha.mp4" autoPlay loop muted playsInline className="w-full h-full object-cover absolute inset-0" />
        <div className="absolute inset-0 flex flex-col items-center justify-center space-y-4">
          <h1 className="text-white text-[35px] font-bold text-center">Vins Corporate Services LLP</h1>
          <h2 className="text-white text-[35px] font-bold text-center">
            Elevate your ambitions with trusted expertise in Hyderabad, India
          </h2>
        </div>
      </div>

      {/* 2. About Us Section (Responsive Grid & Font) */}
      <motion.div className="bg-gray-800 py-8 px-6 md:px-20" initial={{ opacity: 0, y: 100 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-center">
          <img src="/images/6.jpeg" alt="About Us" className="rounded-2xl w-full object-cover shadow-lg" />
          <div>
            <h2 className="text-xl md:text-[30px] font-bold text-white mb-4">About Us</h2>
            <p className="text-base md:text-[20px] text-gray-100 leading-relaxed">
              Vins Corporate Services LLP delivers expert solutions in corporate compliance, advisory, and audit for modern businesses.
              Our Statutory Audit and GST Compliance Review uphold rigorous regulatory standards.
              Advisory & Compliance Support guides clients through evolving business requirements.
              Governance & Restructuring ensures organizations adapt efficiently to new challenges.
              Internal and Tax Audits reinforce financial integrity and statutory compliance.
              Forensic & Investigative Audits detect and prevent financial irregularities.
              Management & Operational Audits optimize performance and workflow effectiveness.
              Bank & Stock Audits offer specialized assurance for financial operations.
              Wealth Advisory, Due Diligence, and Fintech services drive growth and innovation.
            </p>
          </div>
        </div>
      </motion.div>

      {/* 3. Strategic Solutions Section (Responsive Grid & Image) */}
      <motion.div
        className="py-12 px-6 md:px-20"
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
        style={{ backgroundColor: "#141414" }}
      >
        <motion.h2
          className="text-[30px] font-bold text-white text-center mb-8"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Strategic Solutions for Success
        </motion.h2>
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.2 } }
          }}
        >
          {[
            { label: "Smart Solutions", img: "/images/about2.jpeg" },
            { label: "Financial Clarity", img: "/images/about3.jpeg" },
            { label: "Risk Management", img: "/images/about4.jpeg" },
            { label: "Growth Support", img: "/images/about5.jpeg" }
          ].map((point, index) => (
            <motion.div
              key={index}
              className="bg-blue-50 rounded-2xl shadow-xl flex-1 px-6 py-8 border-4 border-blue-900"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-[20px] font-bold mb-3 text-gray-800 border-b-4 border-black pb-2">
                {point.label}
              </h3>
              <img
                src={point.img}
                alt={point.label}
                className="mt-3 rounded-lg shadow w-full sm:w-60 h-36 sm:h-60 object-cover"
              />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* 4. Why Choose Us */}
      <WhyChooseUs />

      {/* 5. Why Connect With Us Section (Responsive Layout & Font) */}
      <div className="bg-gray-800 py-8 px-3 md:px-24 flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12">
        <div className="w-full md:w-1/2 flex justify-center">
          <video src="/videos/v2.mp4" autoPlay loop muted playsInline className="w-full max-w-[320px] md:max-w-[480px] h-[180px] md:h-[460px] rounded-2xl shadow-lg object-cover" />
        </div>
        <div className="w-full md:w-1/2 flex flex-col items-center md:items-start space-y-6">
          <h2 className="text-lg md:text-[30px] font-bold text-white mb-4 text-center md:text-left">Why Connect With Us</h2>
          <div className="flex flex-col items-center" style={{ minHeight: 60, minWidth: 240, maxWidth: 450, width: "100%" }}>
            <motion.div
              key={sliderIndex}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.5 }}
              className="text-base md:text-[25px] font-bold text-white text-center"
              style={{ minHeight: 40, height: 48, display: "flex", alignItems: "center", justifyContent: "center" }}
            >
              {motivationPoints[sliderIndex]}
            </motion.div>
            <div className="flex justify-center gap-2 mt-5">
              {motivationPoints.map((_, i) => (
                <span key={i} className={`inline-block w-3 h-3 rounded-full ${i === sliderIndex ? "bg-blue-700" : "bg-blue-200"}`}></span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

