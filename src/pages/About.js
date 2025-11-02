import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const heroImages = [
  "/images/2.jpeg", "/images/k4.jpeg", "/images/4.jpeg", "/images/3.jpeg", "/images/contact.jpeg"
];
const heroCaptions = [
  "Where Professionalism Meets Progress",
  "Turning Challenges Into Opportunities",
  "Your Financial Journey, Our Expertise",
  "Transforming Ambitions Into Achievements",
  "Excellence in Service, Focused on You"
];

const deckImages = [
  { src: "/images/9.jpeg", caption: "Corporate Services" },
  { src: "/images/abb.jpeg", caption: "Corporate Financial Services" },
  { src: "/images/11.jpeg", caption: "Financial Services" },
  { src: "/images/k.jpeg", caption: "Legal Services" },
  { src: "/images/6.jpeg", caption: "Mergers & Acquisitions" },
  { src: "/images/contact2.jpeg", caption: "Virtual CFO Services" },
  { src: "/images/contact3.jpeg", caption: "Payroll Services" },
  { src: "/images/contact4.jpeg", caption: "HR Services" },
  { src: "/images/contact5.jpeg", caption: "Software Accounting Packages" }
];

export default function About() {
  const [heroIndex, setHeroIndex] = useState(0);
  const [hovered, setHovered] = useState(-1);
  const navigate = useNavigate();

  useEffect(() => {
    const t = setInterval(() => setHeroIndex(x => (x + 1) % heroImages.length), 2500);
    return () => clearInterval(t);
  }, []);

  const TOTAL_WIDTH = 1350;
  const CARD_HEIGHT = 340;
  const N = deckImages.length;
  const baseWidth = 1 / N;
  const expandWidth = 0.22;
  const shrinkWidth = (1 - expandWidth) / (N - 1);

  return (
    <div className="w-full min-h-screen relative flex flex-col">
      <img
        src="/images/12.jpeg"
        alt=""
        className="fixed inset-0 w-full h-full object-cover z-0"
        style={{ pointerEvents: "none" }}
        draggable={false}
      />

      {/* HERO SLIDER */}
      <div className="relative z-10 w-full flex-1 flex flex-col justify-center items-center">
        <img
          key={heroIndex}
          src={heroImages[heroIndex]}
          alt=""
          className="w-full object-cover transition-all duration-700 ease-in-out"
          style={{ height: window.innerWidth < 700 ? '50vh' : '100vh' }}
          draggable={false}
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 pointer-events-none">
          <span className="block text-white font-semibold text-[35px] text-center drop-shadow-lg">
            {heroCaptions[heroIndex]}
          </span>
          <button
            onClick={() => navigate("/contact")}
            className="bg-blue-900 hover:bg-blue-800 text-white font-medium px-10 py-4 rounded-lg text-lg transition-colors duration-300 pointer-events-auto"
          >
            Contact Us
          </button>
          <div className="flex space-x-3 pt-6">
            {heroImages.map((_, i) => (
              <span
                key={i}
                className={`inline-block w-3 h-3 rounded-full transition-all duration-300 ${
                  i === heroIndex ? "bg-red-700" : "bg-red-700/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Folded Images Section */}
      <section className="relative z-10 w-full flex flex-col items-center pt-10 pb-12">
        <div
          className="flex flex-col items-center px-1 py-10"
          style={{
            background: "#21232b",
            borderRadius: "22px",
            boxShadow: "0 8px 40px #0a0c18f1",
            maxWidth: "1050px",
            width: "95%",
            margin: "0 auto"
          }}
        >
          <div
            style={{
              width: "100%",
              overflowX: "auto",
              display: "flex",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: window.innerWidth < 700 ? "98vw" : `${TOTAL_WIDTH}px`,
                height: `${CARD_HEIGHT}px`,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                position: "relative",
                gap: "0px",
                overflowX: "auto"
              }}
            >
              {deckImages.map((img, i) => {
                let widthPercent;
                if (hovered === -1) {
                  widthPercent = baseWidth;
                } else if (hovered === i) {
                  widthPercent = expandWidth;
                } else {
                  widthPercent = shrinkWidth;
                }
                const cardWidth = Math.max(
                  0,
                  Math.round(widthPercent * TOTAL_WIDTH) - 3
                );

                return (
                  <div
                    key={i}
                    onMouseEnter={() => setHovered(i)}
                    onMouseLeave={() => setHovered(-1)}
                    style={{
                      width: `${cardWidth}px`,
                      height: `${CARD_HEIGHT}px`,
                      transition:
                        "width 0.37s cubic-bezier(.42,0,.58,1), box-shadow 0.35s, z-index 0s",
                      zIndex: hovered === i ? 2 : 1,
                      marginLeft: i === 0 ? 0 : "-40px",
                      cursor: "pointer",
                      border: "2px solid #2d2e3f",
                      background: "#282a36",
                      borderRadius: "1.08rem",
                      overflow: "hidden",
                      position: "relative",
                      padding: 0,
                    }}
                    title="Hover to expand"
                  >
                    <img
                      src={img.src}
                      alt={`Service ${i + 1}`}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        display: "block",
                      }}
                      draggable={false}
                    />
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        width: "100%",
                        height: "100%",
                        background: "rgba(20, 20, 32, 0.38)",
                        pointerEvents: "none",
                        zIndex: 1,
                      }}
                    />
                    {img.caption && (
                      <div
                        style={{
                          position: "absolute",
                          top: "50%",
                          left: "50%",
                          transform: "translate(-50%, -50%)",
                          width: "100%",
                          color: "#fff",
                          textAlign: "center",
                          fontWeight: 700,
                          fontSize: hovered === i ? "1.45rem" : "1.15rem",
                          letterSpacing: "0.02em",
                          textShadow: "0 4px 24px #000",
                          zIndex: 2,
                        }}
                      >
                        {img.caption}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CONNECT WITH US BOX */}
      <div
        style={{
          width: window.innerWidth < 700 ? '98vw' : '75%',
          display: 'flex',
          flexDirection: window.innerWidth < 700 ? 'column' : 'row',
          justifyContent: 'center',
          alignItems: 'center',
          margin: '0 auto',
          padding: window.innerWidth < 700 ? '18px 4px 18px 4px' : '50px 8px 50px 8px',
          background: 'rgba(4, 11, 30, 0.86)',
          position: 'relative',
          zIndex: 2,
          marginBottom: window.innerWidth < 700 ? '40px' : '80px'
        }}
      >
        <div
          style={{
            background: '#865a5aff',
            border: '6px solid #3232eaff',
            borderRadius: '18px',
            maxWidth: 800,
            width: '100%',
            boxShadow: '0 4px 24px rgba(34, 34, 34, 0.4)',
            padding: '38px 32px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center'
          }}
        >
          <div style={{ fontSize: 32, fontWeight: 700, marginBottom: 12, color:'#151943' }}>Connect with us</div>
          <div style={{ fontSize: 20, color: 'rgba(240, 250, 245, 1)', marginBottom: 34 }}>
            Feel free to reach out to us. We would be more than happy to host you at our offices.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 19, flexWrap: 'wrap', marginBottom: 5 }}>
            {/* Phone Icon */}
            <span style={{
              background: '#f4f6fa',
              borderRadius: 8,
              padding: 10,
              display: 'flex',
              justifyContent: 'center', alignItems: 'center'
            }}>
              <svg xmlns="http://www.w3.org/2000/svg" fill="#1d2755" width={28} height={28} viewBox="0 0 24 24"><path d="M6.62 10.79a15.093 15.093 0 006.59 6.59l2.2-2.2a1.006 1.006 0 011.11-.21c1.21.49 2.53.76 3.88.76.55 0 1 .45 1 1v3c0 .55-.45 1-1 1C10.07 21 3 13.93 3 5c0-.55.45-1 1-1h3c.55 0 1 .45 1 1 0 1.35.26 2.67.76 3.88.17.46.05 1-.35 1.29l-2.2 2.2z"/></svg>
            </span>
            {/* Email Icon */}
            <span style={{
              background: '#f4f6fa',
              borderRadius: 8,
              padding: 10,
              display: 'flex',
              justifyContent: 'center', alignItems: 'center'
            }}>
              <svg xmlns="http://www.w3.org/2000/svg" fill="#1d2755" width={28} height={28} viewBox="0 0 48 48"><path d="M43 8H5a1 1 0 0 0-1 1v30a1 1 0 0 0 1 1h38a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1zm-1.184 2L24 28.236 6.184 10h35.632zm.184 28H5V11.512l18.216 18.215a1 1 0 0 0 1.544 0L43 11.511V38z"/></svg>
            </span>
            {/* WhatsApp Icon */}
            <span style={{
              background: '#f4f6fa',
              borderRadius: 8,
              padding: 10,
              display: 'flex',
              justifyContent: 'center', alignItems: 'center'
            }}>
              <svg xmlns="http://www.w3.org/2000/svg" width={28} height={28} viewBox="0 0 32 32"><g><ellipse cx="16" cy="16" rx="16" ry="16" fill="#25D366" fillOpacity="0.25"/><path fill="#25D366" d="M22.45,9.55A6.95,6.95,0,0,0,9.54,22.47l-.51,3a.76.76,0,0,0,.95.86l3-.78A6.94,6.94,0,1,0,22.45,9.55Zm-6.41,12A5.33,5.33,0,1,1,21.34,16,5.31,5.31,0,0,1,16.04,21.57Zm2.07-3.85-.59-.17a7.24,7.24,0,0,1-3.07-2.11.56.56,0,0,1,0-.78l.42-.53a.56.56,0,0,1,.8-.13l.47.37a.38.38,0,0,0,.56,0l.83-.93a.56.56,0,0,1,.72-.08,4.45,4.45,0,0,0,2.25,1.07.56.56,0,0,1,.48.55v1.24A.56.56,0,0,1,18.11,17.72Z"/></g></svg>
            </span>
            {/* Contact Now Button */}
            <button
              onClick={() => navigate("/contact")}
              style={{
                background: '#192c7c',
                color: '#fff',
                fontWeight: 600,
                padding: '10px 28px',
                borderRadius: '7px',
                fontSize: 18,
                marginLeft: 18,
                border: 0,
                boxShadow: '0 2px 10px #01216018',
                cursor: 'pointer'
              }}
            >
              Contact Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}


































