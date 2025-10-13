import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

// Hero slider
const heroImages = [
  "/images/2.jpeg", "/images/k4.jpeg", "/images/4.jpeg", "/images/3.jpeg", "/images/6.jpeg"
];
const heroCaptions = [
  "Where Professionalism Meets Progress",
  "Turning Challenges Into Opportunities",
  "Your Financial Journey, Our Expertise",
  "Transforming Ambitions Into Achievements",
  "Excellence in Service, Focused on You"
];

// Fanned deck images
const deckImages = [
  { src: "/images/9.jpeg", caption: "Corporate Services" },
  { src: "/images/abb.jpeg", caption: "Corporate Financial Services" },
  { src: "/images/11.jpeg", caption: "Financial Services" },
  { src: "/images/k.jpeg", caption: "Legal Services" },
  { src: "/images/6.jpeg", caption: "Mergers & Aquisitions" }
];

export default function About() {
  const [heroIndex, setHeroIndex] = useState(0);
  const [hovered, setHovered] = useState(-1);
  const navigate = useNavigate();

  useEffect(() => {
    const t = setInterval(() => setHeroIndex(x => (x + 1) % heroImages.length), 2500);
    return () => clearInterval(t);
  }, []);

  // Deck settings: compact width, same dark background
  const TOTAL_WIDTH = 950;
  const CARD_HEIGHT = 340;
  const N = deckImages.length;
  const baseWidth = 1 / N;
  const expandWidth = 0.40;
  const shrinkWidth = (1 - expandWidth) / (N - 1);

  return (
    <div className="w-full min-h-screen relative flex flex-col">
      {/* Light BG behind entire site */}
      <img src="/images/12.jpeg" alt="" className="fixed inset-0 w-full h-full object-cover z-0" style={{ pointerEvents: "none" }} draggable={false} />

      {/* HERO SLIDER */}
      <div className="relative z-10 w-full flex-1 flex flex-col justify-center items-center">
        <img
          key={heroIndex}
          src={heroImages[heroIndex]}
          alt=""
          className="w-full h-screen object-cover transition-all duration-700 ease-in-out"
          draggable={false}
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 pointer-events-none">
          <span className="block text-white font-semibold text-[35px] text-center drop-shadow-lg">{heroCaptions[heroIndex]}</span>
          <button
            onClick={() => navigate("/contact")}
            className="bg-blue-900 hover:bg-blue-800 text-white font-medium px-10 py-4 rounded-lg text-lg transition-colors duration-300 pointer-events-auto"
          >Contact Us</button>
          <div className="flex space-x-3 pt-6">
            {heroImages.map((_, i) => (
              <span key={i} className={`inline-block w-3 h-3 rounded-full transition-all duration-300 ${i === heroIndex ? "bg-red-700" : "bg-red-700/50"}`} />
            ))}
          </div>
        </div>
      </div>

      {/* STRUCTURE BOX (big, centered, dark background) */}
      <section className="relative z-10 w-full flex flex-col items-center pt-10 pb-12">
        <div 
          className="flex flex-col items-center px-2 py-7"
          style={{
            width: `${TOTAL_WIDTH + 44}px`,
            maxWidth: `${TOTAL_WIDTH + 44}px`,
            minWidth: "340px",
            margin: "0 auto",
            background: "#21232b",   // FULL dark grey background
            borderRadius: "22px",
            boxShadow: "0 8px 40px #0a0c18f1"
          }}
        >
          {/* Fanned deck */}
          <div
            style={{
              width: `${TOTAL_WIDTH}px`,
              height: `${CARD_HEIGHT}px`,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              position: "relative",
              gap: "0px"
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
              // Subtract 3px for compactness
              const cardWidth = Math.max(0, Math.round(widthPercent * TOTAL_WIDTH) - 3);

              return (
                <div
                  key={i}
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(-1)}
                  style={{
                    width: `${cardWidth}px`,
                    height: `${CARD_HEIGHT}px`,
                    transition: "width 0.37s cubic-bezier(.42,0,.58,1), box-shadow 0.35s, z-index 0s",
                    zIndex: hovered === i ? 2 : 1,
                    marginLeft: i === 0 ? 0 : "-40px",
                    cursor: "pointer",
                    border: "2px solid #2d2e3f",
                    background: "#282a36",
                    borderRadius: "1.08rem",
                    overflow: "hidden",
                    position: "relative",
                    padding: 0 // ensures image fills card horizontally
                  }}
                  title="Hover to expand"
                >
                  {/* Image fills card up to border */}
                  <img
                    src={img.src}
                    alt={`Service ${i + 1}`}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                      borderRadius: "0px" // card handles border radius, image fills width
                    }}
                    draggable={false}
                  />
                  {/* Dark overlay for caption clarity */}
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      width: "100%",
                      height: "100%",
                      background: "rgba(20, 20, 32, 0.38)", // semi-transparent dark overlay
                      pointerEvents: "none",
                      zIndex: 1
                    }}
                  />
                  {/* Overlayed Caption - Centered Middle, Above Overlay */}
                  {img.caption && (
                    <div style={{
                      position: "absolute",
                      top: "50%",
                      left: "50%",
                      transform: "translate(-50%, -50%)",
                      width: "100%",
                      color: "#fff",
                      textAlign: "center",
                      fontWeight: 700,
                      fontSize: hovered === i ? "1.48rem" : "1.28rem",
                      letterSpacing: "0.02em",
                      textShadow: "0 4px 24px #000",
                      zIndex: 2
                    }}>
                      {img.caption}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}



























