import { motion } from "framer-motion";
import { useState } from "react";

// Példa képek (cseréld le saját képeidre vagy töltsd be dinamikusan)
const images = [
  "/images/kep2.jpg",
  "/images/kep4.jpg",
  "/images/kep5.jpg",
  "/images/kep6.jpg",
  "/images/kep7.jpg",
  "/images/kep8.jpg",
  "/images/kep9.jpg",
  "/images/kep10.jpg",
  "/images/kep11.jpg",
  "/images/kep12.jpg",
  "/images/kep13.jpg",
  "/images/kep14.jpg",
  "/images/kep15.jpg",
  "/images/kep16.jpg",
  "/images/kep17.jpg",
  "/images/kep18.jpg",
  "/images/kep19.jpg",
  "/images/kep20.jpg",
  "/images/kep21.jpg",
  "/images/kep22.jpg",
  "/images/kep23.jpg",
  "/images/kep24.jpg",
  "/images/kep25.jpg",
  "/images/kep26.jpg",
  // ...további képek
];

const Photos = () => {
  const [visibleCount, setVisibleCount] = useState(6);

  const handleShowMore = () => {
    setVisibleCount((prev) => Math.min(prev + 6, images.length));
  };

  return (
    <section
      id="photos"
      className="w-full min-h-[40vh] bg-gradient-to-b from-gray-800 via-gray-950 to-gray-800 py-16 px-4 md:px-12 lg:px-20"
    >
      <motion.div
        className="max-w-7xl mx-auto"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-heading text-red-400 font-extrabold mb-10 text-center drop-shadow">
            Galéria
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {images.slice(0, visibleCount).map((src, idx) => (
              <div
                key={src}
                className="rounded-2xl overflow-hidden shadow-lg bg-gray-900 border-2 border-gray-700 hover:border-red-400 transition"
              >
                <img
                  src={src}
                  alt={`Galéria kép ${idx + 1}`}
                  className="w-full h-64 object-cover scale-100 hover:scale-105 transition-all duration-300"
                  loading={idx < 6 ? "eager" : "lazy"}
                />
              </div>
            ))}
          </div>
          {visibleCount < images.length && (
            <div className="flex justify-center mt-10">
              <button
                onClick={handleShowMore}
                className="flex items-center gap-2 px-6 py-3 bg-red-500 text-white font-bold rounded-full shadow-lg hover:bg-red-600 transition"
              >
                További képek
                <span className="inline-block">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                    <path d="M12 16L6 10H18L12 16Z" fill="currentColor" />
                  </svg>
                </span>
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </section>
  );
};

export default Photos;
