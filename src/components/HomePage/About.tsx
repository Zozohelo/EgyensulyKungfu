import { motion } from "framer-motion";
import instructorImage from "../../../public/images/Zoli.jpg"; // Cseréld a megfelelő képre

const About = () => {
  return (
    <section
      id="about"
      className="w-full min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-800 py-24 px-6 md:px-12 lg:px-20"
    >
      <motion.div
        className="max-w-7xl mx-auto"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        {/* Szekció címe */}
        <div className="text-center  mb-20">
          <h2 className="text-4xl md:text-5xl  text-red-500 font-extrabold drop-shadow-lg">
            Rólunk
          </h2>
        </div>

        {/* Általános bemutatkozás */}
        <div className="text-center md:text-left space-y-6 mb-20 max-w-5xl mx-auto">
          <p className="text-lg md:text-xl text-gray-200 leading-relaxed">
            2017 óta vagyunk jelen a{" "}
            <span className="font-semibold text-red-400">
              Csili Művelődési Központban
            </span>
            , ahol modern és tradicionális kungfu technikákat ötvözünk. Klubunk
            célja, hogy minden résztvevő megtalálja a számára legmegfelelőbb
            fejlődési utat, testileg és szellemileg egyaránt.
            <br />
            <br />
            Oktatásunk alapja a klasszikus kungfu, mely az erőt, a koncentrációt
            és a fegyelmet fejleszti, miközben modern edzésmódszerekkel tesszük
            hatékonyabbá a fejlődést.
            <br />
            <br />
            <span className="bg-gray-800 px-2 py-1 rounded text-red-300 font-semibold">
              13 éves kortól várjuk
            </span>{" "}
            a jelentkezőket, akik szeretnének fejlődni, önbizalmat szerezni és
            megtanulni a valódi önvédelmet.
          </p>
        </div>

        {/* Oktató bemutatása */}
        <div className="flex flex-col lg:flex-row items-center lg:space-x-16 space-y-10 lg:space-y-0 bg-gray-800/80 rounded-3xl p-8 lg:p-16 shadow-2xl">
          {/* Kép */}
          <div className="flex-shrink-0 w-full lg:w-1/3 flex justify-center">
            <motion.img
              src={instructorImage}
              alt="Kozma Zoltán - oktató"
              className="w-64 h-64 sm:w-72 sm:h-72 object-cover rounded-2xl shadow-2xl"
              initial={{ scale: 0.9 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
          </div>

          {/* Szöveg */}
          <div className="flex-1 w-full text-center lg:text-left space-y-6">
            <h3 className="text-2xl md:text-3xl lg:text-4xl font-heading text-red-400 font-bold drop-shadow">
              Kozma Zoltán{" "}
              <span className="text-red-200 font-normal">- oktató</span>
            </h3>
            <div className="text-gray-200 text-lg md:text-xl leading-relaxed">
              <span className="block font-semibold text-red-300 mb-4">
                Tapasztalatok, mérföldkövek:
              </span>
              <ul className="list-disc list-inside mt-3 space-y-2 text-gray-300 ml-3 lg:ml-6">
                <li>1985-1988: Chuan'Fa Kung Fu, instruktor</li>
                <li>1989-1995: Magánoktatás (Daru Kung Fu)</li>
                <li>
                  1993: Yakuza Iss Hogai Testőriskola (Margitszigeti Atlétikai
                  Centrum)
                </li>
                <li>
                  2011-2017: Hidden Tang Tiger Martial Arts Kung Fu School
                  instruktor (Tibeti Harcművészet)
                </li>
                <li>
                  2015: Egyéni oktatás Civil Combat Kung Fu, házi és szabad tér
                </li>
                <li>
                  2017: Black Crane Kung Fu, magán oktatás Csili Művelődési
                  Központ
                </li>
                <li>
                  2022-től: Egyensúly Magán Önvédelmi Sport Klub – jelenleg is
                  itt tartunk edzéseket
                </li>
              </ul>
              <span className="block mt-6 text-gray-300 text-base md:text-lg">
                Szenvedélye, hogy átadja a tradicionális és modern kungfu
                tudását, miközben minden résztvevőt támogat a testi-lelki
                fejlődésében és önvédelmi képességeinek fejlesztésében.
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
