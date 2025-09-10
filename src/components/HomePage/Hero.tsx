import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section
      id="home"
      className="w-full bg-gradient-to-b from-white via-white to-gray-500 pt-50 pb-20 px-6 md:px-12 lg:px-20"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Bal oldal - szöveg */}
        <motion.div
          className="space-y-6 text-center md:text-left"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.h1
            className="text-4xl md:text-5xl font-extrabold text-red-900 leading-tight"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            Egyensúly Magán Önvédelmi Sport Klub
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl text-gray-800"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            Tanuld meg a kungfu ősi mozdulatait, fejleszd a tested és a lelked
            egyaránt. Személyre szabott edzések kezdőknek és haladóknak.
          </motion.p>
          <motion.a
            href="#contact"
            className="inline-block bg-blue-950 text-white px-8 py-3 rounded-xl text-lg font-semibold shadow-md hover:bg-red-900 transition duration-300 mx-auto md:mx-0"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Kapcsolatfelvétel
          </motion.a>
        </motion.div>

        {/* Jobb oldal - logó */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
        >
          <motion.img
            src="../../../public/images/logo.png"
            className="w-70 h-70"
            alt="Egyensúly Klub Logo"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{
              duration: 2,
              ease: "easeInOut",
              repeat: Infinity,
            }}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
