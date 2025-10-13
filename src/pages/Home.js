import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Home() {
  const motivationPoints = [
    "Trust. Expertise. Results.",
    "Personalized guidance—every client is unique.",
    "Fast support, transparent advice.",
    "Excellence in every detail.",
    "Building partnerships, not just transactions.",
    "Your business growth is our mission."
  ];
  const [sliderIndex, setSliderIndex] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSliderIndex(i => (i + 1) % motivationPoints.length);
    }, 2500);
    return () => clearTimeout(timer);
  }, [sliderIndex, motivationPoints.length]);

  return (
    <div>
      {/* 1. Full-Screen Video Background Welcome */}
      <div className="relative h-screen w-full overflow-hidden flex flex-col items-center justify-center">
        <video
          src="/videos/ca.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover absolute inset-0"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center space-y-4">
          <div className="bg-black bg-opacity-90 rounded-md px-3 py-2 border border-blue-400 shadow-md">
            <h1 className="text-white text-[25px] font-bold text-center">
              Vins Corporate Services LLP
            </h1>
          </div>
          <div className="bg-black bg-opacity-90 rounded-md px-2.5 py-2 border border-blue-400 shadow">
            <h2 className="text-white text-[20px] font-bold text-center">
              Elevate your ambitions with trusted expertise in Hyderabad, India
            </h2>
          </div>
        </div>
      </div>

      {/* 2. About Us Section */}
      <motion.div
        className="bg-gray-800 py-8 px-6 md:px-20"
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -120 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <img
              src="/images/5.jpeg"
              alt="About Us"
              className="rounded-2xl w-full object-cover shadow-lg"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 120 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <h2 className="text-[25px] font-bold text-white mb-4">About Us</h2>
            <p className="text-[14px] text-gray-100 leading-relaxed space-y-3">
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
          </motion.div>
        </div>
      </motion.div>

      {/* 3. Our Mission */}
      <motion.div
        className="bg-gray-200 py-8 px-6 md:px-20"
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <div className="grid md:grid-cols-2 gap-4 items-center">
          <motion.div
            initial={{ opacity: 0, x: -120 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true }}
            className="flex flex-col items-center"
          >
            <h2 className="text-[25px] font-bold text-gray-800 mb-4 text-center">Our Mission</h2>
            <img
              src="/images/caw.jpeg"
              alt="Our Mission"
              className="rounded-2xl h-96 w-full object-cover shadow-lg"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 120 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <ul className="space-y-4 text-[14px] text-gray-600">
              <li className="flex items-start">
                <span className="text-blue-600 text-lg mr-3 mt-1">♦</span>
                <span className="leading-relaxed">
                  <strong className="text-gray-800">Excellence in Financial Management:</strong> Delivering comprehensive accounting, auditing, and tax services with precision and integrity.
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 text-lg mr-3 mt-1">♦</span>
                <span className="leading-relaxed">
                  <strong className="text-gray-800">Strategic Business Growth:</strong> Empowering clients with advisory, tax audits, and governance solutions for sustainable growth.
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 text-lg mr-3 mt-1">♦</span>
                <span className="leading-relaxed">
                  <strong className="text-gray-800">Technology-Driven Solutions:</strong> Streamlining finances through digital payments, fintech, and automated operational audits.
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 text-lg mr-3 mt-1">♦</span>
                <span className="leading-relaxed">
                  <strong className="text-gray-800">Long-Term Partnerships:</strong> Building trusted relationships through due diligence, forensic audits, and wealth advisory.
                </span>
              </li>
            </ul>
          </motion.div>
        </div>
      </motion.div>

      {/* 4. Strategic Solutions for Success Section */}
      <motion.div
        className="bg-gray-800 py-12 px-6 md:px-20"
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <motion.h2
          className="text-[25px] font-bold text-white text-center mb-8"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Strategic Solutions for Success
        </motion.h2>
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center"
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
                className="mt-3 rounded-lg shadow w-60 h-60 object-cover"
              />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* 5. Our Services Section */}
      <motion.div
        className="py-16 px-2 md:px-8 bg-gray-300"
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <h2 className="text-[25px] font-bold text-gray-800 text-center mb-12">
          Our Services
        </h2>
        <div className="flex flex-col md:flex-row gap-5 justify-center items-stretch max-w-7xl mx-auto">
          {/* Corporate Services */}
          <motion.div
            className="bg-green-100 rounded-2xl shadow-xl flex-1 px-4 py-6 border-4 border-blue-900 min-w-[180px] max-w-[220px]"
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <h3 className="text-[17px] font-bold mb-3 text-gray-800 border-b-4 border-black pb-2 text-center">
              Corporate Services
            </h3>
            <ul className="space-y-2 text-[13px] text-gray-700 font-bold">
              <li>Company Incorporation</li>
              <li>GST Audit & Compliance Review</li>
              <li>Advisory & Compliance Support</li>
              <li>Governance & Restructuring</li>
            </ul>
          </motion.div>
          {/* Corporate Financial Services */}
          <motion.div
            className="bg-blue-100 rounded-2xl shadow-xl flex-1 px-4 py-6 border-4 border-blue-900 min-w-[180px] max-w-[220px]"
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.18 }}
          >
            <h3 className="text-[17px] font-bold mb-3 text-gray-800 border-b-4 border-black pb-2 text-center">
              Corporate Financial Services
            </h3>
            <ul className="space-y-2 text-[13px] text-gray-700 font-bold">
              <li>Internal Audit & Tax Audit</li>
              <li>Forensic & Investigative Audit</li>
              <li>Management & Operational Audit</li>
              <li>Financial Reporting & Assurance</li>
            </ul>
          </motion.div>
          {/* Financial Services */}
          <motion.div
            className="bg-yellow-100 rounded-2xl shadow-xl flex-1 px-4 py-6 border-4 border-blue-900 min-w-[180px] max-w-[220px]"
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.21 }}
          >
            <h3 className="text-[17px] font-bold mb-3 text-gray-800 border-b-4 border-black pb-2 text-center">
              Financial Services
            </h3>
            <ul className="space-y-2 text-[13px] text-gray-700 font-bold">
              <li>Bank & Stock Audit</li>
              <li>Wealth & Investment Advisory</li>
              <li>Due Diligence Audit</li>
              <li>Digital Payments & Fintech</li>
            </ul>
          </motion.div>
          {/* Legal Services */}
          <motion.div
            className="bg-purple-100 rounded-2xl shadow-xl flex-1 px-4 py-6 border-4 border-blue-900 min-w-[180px] max-w-[220px]"
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.24 }}
          >
            <h3 className="text-[17px] font-bold mb-3 text-gray-800 border-b-4 border-black pb-2 text-center">
              Legal Services
            </h3>
            <ul className="space-y-2 text-[13px] text-gray-700 font-bold">
              <li>Legal Documentation & Contracts</li>
              <li>Regulatory Compliance Advisory</li>
              <li>Litigation & Dispute Resolution</li>
              <li>Intellectual Property Support</li>
            </ul>
          </motion.div>
          {/* Mergers & Acquisitions */}
          <motion.div
            className="bg-pink-100 rounded-2xl shadow-xl flex-1 px-4 py-6 border-4 border-blue-900 min-w-[180px] max-w-[220px]"
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.27 }}
          >
            <h3 className="text-[17px] font-bold mb-3 text-gray-800 border-b-4 border-black pb-2 text-center">
              Mergers & Acquisitions
            </h3>
            <ul className="space-y-2 text-[13px] text-gray-700 font-bold">
              <li>M&A Due Diligence</li>
              <li>Deal Structuring & Negotiation</li>
              <li>Regulatory & Legal Compliance</li>
              <li>Post-Merger Integration</li>
            </ul>
          </motion.div>
        </div>
      </motion.div>
       {/* 6. Benefits of Choosing Us Section */}
      <motion.div
        className="bg-gray-900 py-16 px-6 md:px-20"
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <motion.h2
          className="text-[25px] font-bold text-gray-100 text-left mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Benefits of Choosing Us
        </motion.h2>
        <div className="max-w-5xl mx-auto relative min-h-[400px] flex items-center justify-center">
          <motion.div
            className="bg-blue-900 text-white rounded-full w-40 h-40 flex items-center justify-center text-center font-bold relative z-10 shadow-xl"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div>
              <div className="text-[14px] font-bold">Vins</div>
              <div className="text-[14px] font-bold">Corporate</div>
            </div>
          </motion.div>
          {[
            { label: "Expertise", desc: "Professional knowledge & skills", angle: 0 },
            { label: "Reliability", desc: "Consistent service delivery", angle: 60 },
            { label: "Accuracy", desc: "Precise financial reporting", angle: 120 },
            { label: "Innovation", desc: "Modern technology solutions", angle: 180 },
            { label: "Growth", desc: "Business expansion support", angle: 240 },
            { label: "Trust", desc: "Long-term client relationships", angle: 300 }
          ].map((item, index) => {
            const radius = 220;
            const x = Math.cos((item.angle - 90) * Math.PI / 180) * radius;
            const y = Math.sin((item.angle - 90) * Math.PI / 180) * radius;
            return (
              <motion.div
                key={index}
                className="absolute bg-white border-4 border-blue-600 rounded-xl p-4 w-36 h-28 flex flex-col items-center justify-center text-center font-bold shadow-lg hover:shadow-xl transition-all cursor-pointer group"
                style={{
                  left: `calc(50% + ${x}px - 72px)`,
                  top: `calc(50% + ${y}px - 56px)`
                }}
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className="text-blue-900 font-bold text-[14px] mb-1">{item.label}</div>
                <div className="text-gray-600 text-[14px] leading-tight">{item.desc}</div>
              </motion.div>
            );
          })}
          {[0, 60, 120, 180, 240, 300].map((angle, index) => {
            const startRadius = 80;
            const endRadius = 150;
            const x1 = Math.cos((angle - 90) * Math.PI / 180) * startRadius;
            const y1 = Math.sin((angle - 90) * Math.PI / 180) * startRadius;
            const x2 = Math.cos((angle - 90) * Math.PI / 180) * endRadius;
            const y2 = Math.sin((angle - 90) * Math.PI / 180) * endRadius;
            return (
              <motion.div
                key={index}
                className="absolute w-0.5 bg-blue-300 origin-bottom"
                style={{
                  left: `calc(50% + ${x1}px)`,
                  top: `calc(50% + ${y1}px)`,
                  height: `${endRadius - startRadius}px`,
                  transform: `rotate(${angle}deg)`
                }}
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                transition={{ duration: 0.8, delay: 0.8 + index * 0.05 }}
              />
            );
          })}
        </div>
      </motion.div>

      {/* 7. Key Indicators Section */}
      <motion.div
        className="bg-blue-900 py-6 px-6 md:px-20"
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <motion.h2
          className="text-[25px] font-bold text-white text-center mb-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Key Indicators
        </motion.h2>
        <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-4">
          <motion.div
            className="bg-blue-800 rounded-xl p-5 text-center shadow-lg"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-[14px] font-bold text-white mb-2">Obligation of Contribution</h3>
            <div className="text-[14px] font-bold text-white mb-1">₹ 50.00 K</div>
            
          </motion.div>
          <motion.div
            className="bg-blue-800 rounded-xl p-5 text-center shadow-lg"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-[14px] font-bold text-white mb-2">Company Establishment</h3>
            <div className="text-[14px] font-bold text-white mb-1">11 November 2020</div>
          </motion.div>
          <motion.div
            className="bg-blue-800 rounded-xl p-5 text-center shadow-lg"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-[14px] font-bold text-white mb-2">Last Filing with ROC</h3>
            <div className="text-[14px] font-bold text-white mb-1">31 Mar 2024</div>
          </motion.div>
        </div>
      </motion.div>

      {/* 8. Why Connect With Us: Increased Size */}
      <div className="bg-gray-800 py-12 px-6 md:px-24 flex items-center justify-center">
        <div className="max-w-6xl w-full flex flex-col md:flex-row items-center gap-12 md:gap-20">
          <div className="flex-1 flex justify-center">
            <video
              src="/videos/v2.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="w-full max-w-[480px] h-[460px] rounded-2xl shadow-lg object-cover"
            />
          </div>
          <div className="flex-1 flex flex-col items-center md:items-start">
            <h2 className="text-[25px] font-bold text-white mb-8 text-center md:text-left">
              Why Connect With Us
            </h2>
            <div className="flex flex-col items-center" style={{ minHeight: 60, minWidth: 240, maxWidth: 450, width: "100%" }}>
              <motion.div
                key={sliderIndex}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={{ duration: 0.5 }}
                className="text-[22px] md:text-[22px] font-bold text-white text-center"
                style={{ minHeight: 40, height: 48, display: "flex", alignItems: "center", justifyContent: "center" }}
              >
                {motivationPoints[sliderIndex]}
              </motion.div>
              <div className="flex justify-center gap-2 mt-5">
                {motivationPoints.map((_, i) => (
                  <span
                    key={i}
                    className={`inline-block w-3 h-3 rounded-full transition-all duration-300 ${
                      i === sliderIndex ? "bg-blue-700" : "bg-blue-200"
                    }`}
                  ></span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
