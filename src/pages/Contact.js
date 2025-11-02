import React from "react";

export default function Contact() {
  return (
    <div className="w-full flex flex-col">
      {/* Image with overlay and caption at top */}
      <div
        className="w-full relative"
        style={{ height: window.innerWidth < 700 ? "38vh" : "75vh" }}
      >
        <img
          src="/images/5.jpeg"
          alt="Contact"
          className="w-full h-full object-cover"
          draggable="false"
          style={{ display: "block" }}
        />
        <div className="absolute inset-0 bg-gray-900 bg-opacity-35" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
          <h2 className="text-white font-bold drop-shadow-lg text-center mb-6 text-xl md:text-2xl">
            Contact Us
          </h2>
          <p className="text-white font-semibold text-center drop-shadow px-4 text-lg md:text-2xl">
            We Would Be Happy To Meet You And Learn All About Your Business
          </p>
        </div>
      </div>

      {/* FLEX ROW: Image left, contact box right with same height and side curve */}
      <div
        className="w-full flex justify-center items-center mt-12 mb-12 gap-4 max-w-5xl mx-auto"
        style={{
          flexDirection: window.innerWidth < 700 ? "column" : "row",
        }}
      >
        {/* Image on left */}
        <div
          className="flex-shrink-0 overflow-hidden rounded-[55px] shadow-lg"
          style={{
            width: window.innerWidth < 700 ? "90vw" : "50%",
            height: window.innerWidth < 700 ? "260px" : "438px",
            marginBottom: window.innerWidth < 700 ? "20px" : "0",
          }}
        >
          <img
            src="/images/z.jpeg"
            alt="Contact Visual"
            className="w-full h-full object-cover rounded-[60px]"
            draggable="false"
          />
        </div>

        {/* Contact box on right with side curve shape */}
        <div
          className="flex flex-col items-center justify-center bg-black bg-opacity-95 rounded-[60px] shadow-2xl border-2 border-white py-8 px-8 z-20"
          style={{
            width: window.innerWidth < 700 ? "95vw" : "50%",
            margin: "0 auto",
          }}
        >
          <h2 className="text-white font-bold mb-4 text-center text-lg md:text-xl">
            Let's Meet
          </h2>
          <div className="flex items-center justify-center mb-4 gap-3">
            <span className="text-white font-bold text-lg md:text-xl">
              Vins Corporate Services LLP
            </span>
          </div>
          <div className="space-y-3 text-white text-center font-semibold mb-6 text-base md:text-lg">
            <div className="flex items-center justify-center gap-2">
              <span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="white"
                  height={20}
                  width={20}
                  viewBox="0 0 24 24"
                >
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 20c0-3.333 5.333-5 8-5s8 1.667 8 5v2H4v-2z" />
                </svg>
              </span>
              <span>Vijay Kumar Polireddy</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="white"
                  width={20}
                  height={20}
                  viewBox="0 0 24 24"
                >
                  <path d="M6.62 10.79a15.093 15.093 0 006.59 6.59l2.2-2.2a1.006 1.006 0 011.11-.21c1.21.49 2.53.76 3.88.76.55 0 1 .45 1 1v3c0 .55-.45 1-1 1C10.07 21 3 13.93 3 5c0-.55.45-1 1-1h3c.55 0 1 .45 1 1 0 1.35.26 2.67.76 3.88.17.46.05 1-.35 1.29l-2.2 2.2z" />
                </svg>
              </span>
              <span>9177778000</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={20}
                  height={20}
                  viewBox="0 0 32 32"
                >
                  <g>
                    <ellipse
                      cx="16"
                      cy="16"
                      rx="16"
                      ry="16"
                      fill="#25D366"
                      fillOpacity="0.25"
                    />
                    <path
                      fill="#25D366"
                      d="M22.45,9.55A6.95,6.95,0,0,0,9.54,22.47l-.51,3a.76.76,0,0,0,.95.86l3-.78A6.94,6.94,0,1,0,22.45,9.55Zm-6.41,12A5.33,5.33,0,1,1,21.34,16,5.31,5.31,0,0,1,16.04,21.57Zm2.07-3.85-.59-.17a7.24,7.24,0,0,1-3.07-2.11.56.56,0,0,1,0-.78l.42-.53a.56.56,0,0,1,.8-.13l.47.37a.38.38,0,0,0,.56,0l.83-.93a.56.56,0,0,1,.72-.08,4.45,4.45,0,0,0,2.25,1.07.56.56,0,0,1,.48.55v1.24A.56.56,0,0,1,18.11,17.72Z"
                    />
                  </g>
                </svg>
              </span>
              <span>9177778000</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={20}
                  height={20}
                  viewBox="0 0 48 48"
                >
                  <path
                    fill="white"
                    d="M43 8H5a1 1 0 0 0-1 1v30a1 1 0 0 0 1 1h38a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1zm-1.184 2L24 28.236 6.184 10h35.632zm.184 28H5V11.512l18.216 18.215a1 1 0 0 0 1.544 0L43 11.511V38z"
                  />
                </svg>
              </span>
              <span>vinscsinfo@gmail.com</span>
            </div>
          </div>

          {/* Connect With Us Row with larger circular icons */}
          <div className="flex flex-col items-center mt-8">
            <span className="text-white font-semibold mb-3 tracking-wider text-lg md:text-xl">
              Connect With Us
            </span>
            <div className="flex gap-4">
              <span className="inline-flex items-center justify-center rounded-full bg-green-500 w-8 h-8">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={16}
                  height={16}
                  viewBox="0 0 32 32"
                >
                  <g>
                    <path
                      fill="white"
                      d="M22.45,9.55A6.95,6.95,0,0,0,9.54,22.47l-.51,3a.76.76,0,0,0,.95.86l3-.78A6.94,6.94,0,1,0,22.45,9.55Zm-6.41,12A5.33,5.33,0,1,1,21.34,16,5.31,5.31,0,0,1,16.04,21.57Zm2.07-3.85-.59-.17a7.24,7.24,0,0,1-3.07-2.11.56.56,0,0,1,0-.78l.42-.53a.56.56,0,0,1,.8-.13l.47.37a.38.38,0,0,0,.56,0l.83-.93a.56.56,0,0,1,.72-.08,4.45,4.45,0,0,0,2.25,1.07.56.56,0,0,1,.48.55v1.24A.56.56,0,0,1,18.11,17.72Z"
                    />
                  </g>
                </svg>
              </span>

              <span className="inline-flex items-center justify-center rounded-full bg-white w-8 h-8">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="#000"
                  width={14}
                  height={14}
                  viewBox="0 0 24 24"
                >
                  <path d="M6.62 10.79a15.093 15.093 0 006.59 6.59l2.2-2.2a1.006 1.006 0 011.11-.21c1.21.49 2.53.76 3.88.76.55 0 1 .45 1 1v3c0 .55-.45 1-1 1C10.07 21 3 13.93 3 5c0-.55.45-1 1-1h3c.55 0 1 .45 1 1 0 1.35.26 2.67.76 3.88.17.46.05 1-.35 1.29l-2.2 2.2z" />
                </svg>
              </span>

              <span className="inline-flex items-center justify-center rounded-full bg-white w-8 h-8">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={14}
                  height={14}
                  viewBox="0 0 48 48"
                >
                  <path
                    fill="#000"
                    d="M43 8H5a1 1 0 0 0-1 1v30a1 1 0 0 0 1 1h38a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1zm-1.184 2L24 28.236 6.184 10h35.632zm.184 28H5V11.512l18.216 18.215a1 1 0 0 0 1.544 0L43 11.511V38z"
                  />
                </svg>
              </span>

              <span className="inline-flex items-center justify-center rounded-full bg-white w-8 h-8">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  height={14}
                  width={14}
                  viewBox="0 0 24 24"
                >
                  <circle cx="12" cy="8" r="6" fill="black" />
                  <path
                    d="M4 20c0-3.333 5.333-5 8-5s8 1.667 8 5v2H4v-2z"
                    fill="black"
                  />
                </svg>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}



