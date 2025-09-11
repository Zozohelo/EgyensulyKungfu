import { motion, AnimatePresence } from "framer-motion";
import React from "react";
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

const backdropVariants = {
  visible: { opacity: 1 },
  hidden: { opacity: 0 },
};

const modalVariants = {
  hidden: { opacity: 0, scale: 0.96, y: 40 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 400, damping: 30 },
  },
  exit: { opacity: 0, scale: 0.96, y: 40 },
};

const Photos = () => {
  const [visibleCount, setVisibleCount] = useState(6);
  const [modalOpen, setModalOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleShowMore = () => {
    setVisibleCount((prev) => Math.min(prev + 6, images.length));
  };

  const openModal = (idx: number) => {
    setActiveIndex(idx);
    setModalOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    setModalOpen(false);
    document.body.style.overflow = "";
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  // Escape bezárás
  React.useEffect(() => {
    if (!modalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft")
        setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
      if (e.key === "ArrowRight")
        setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [modalOpen]);

  return (
    <section
      id="photos"
      className="w-full min-h-[40vh] bg-gradient-to-b from-gray-800 via-gray-950 to-gray-800 py-16 px-4 md:px-12 lg:px-20"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-heading text-red-400 font-extrabold mb-10 text-center drop-shadow">
          Galéria
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {images.slice(0, visibleCount).map((src, idx) => (
            <div
              key={src}
              className="rounded-2xl overflow-hidden shadow-lg bg-gray-900 border-2 border-gray-700 hover:border-red-400 transition cursor-pointer"
              onClick={() => openModal(idx)}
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

      {/* Modal FULLSCREEN képgaléria */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 backdrop-blur-lg"
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={backdropVariants}
            onClick={closeModal}
          >
            {/* Elmosott háttér a kiválasztott képből */}
            <motion.div
              className="fixed inset-0 -z-10 overflow-hidden"
              style={{
                backgroundImage: `url(${images[activeIndex]})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                filter: "blur(32px) brightness(0.4)",
                opacity: 0.7,
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              exit={{ opacity: 0 }}
            />
            <motion.div
              className="relative flex flex-col items-center justify-center max-w-3xl w-full mx-4"
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={images[activeIndex]}
                alt={`Galéria nagy kép ${activeIndex + 1}`}
                className="rounded-2xl shadow-2xl max-h-[80vh] w-auto object-contain transition-all duration-300"
                draggable={false}
              />
              <div className="flex gap-8 mt-6 items-center justify-center">
                <button
                  aria-label="Előző kép"
                  onClick={handlePrev}
                  className="bg-white/10 hover:bg-red-400 text-white rounded-full p-3 shadow-lg transition"
                >
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M15 19L8 12L15 5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
                <span className="text-lg text-white/80 font-bold select-none drop-shadow">
                  {activeIndex + 1} / {images.length}
                </span>
                <button
                  aria-label="Következő kép"
                  onClick={handleNext}
                  className="bg-white/10 hover:bg-red-400 text-white rounded-full p-3 shadow-lg transition"
                >
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M9 5L16 12L9 19"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
              <button
                aria-label="Bezárás"
                onClick={closeModal}
                className="absolute top-4 right-4 bg-white/20 hover:bg-red-500 text-white rounded-full p-2 shadow-lg transition"
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M6 18L18 6M6 6L18 18"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Photos;
