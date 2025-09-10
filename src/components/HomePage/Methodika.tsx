import { motion } from "framer-motion";

const Methodika = () => {
  return (
    <section
      id="methodika"
      className="w-full bg-gradient-to-b from-gray-800 via-gray-950 to-gray-800 py-16 px-4 md:px-12 lg:px-20"
    >
      <motion.div
        className="max-w-7xl mx-auto"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <div className="max-w-5xl mx-auto bg-gray-900/80 rounded-3xl shadow-2xl p-8 md:p-12">
          <h2 className="text-4xl md:text-5xl font-heading text-red-400 font-extrabold mb-8 text-center drop-shadow">
            Metodika
          </h2>
          <h3 className="text-xl md:text-2xl text-gray-300 font-bold mb-4 text-center">
            Klubunk elméleti és gyakorlati tanításai
          </h3>
          <div className="space-y-6 text-gray-200 text-lg md:text-xl leading-relaxed mb-8">
            <p>
              Fontosnak tartjuk, hogy a mozgás öröme, ha nem is mindenkihez, de
              szélesebb körben eljusson az emberekhez.
              <br />
              Ezen felül – mivel mi harci technikákat oktatunk önvédelmi
              használatra – fontos, hogy fizikai erő is megjelenjen és fejlődjön
              a tanulóknál.
              <br />
              Lelki és fizikai fázisokon mennek keresztül, amihez minden
              szükséges támogatást megadunk.
              <br />
              Klubunk lényege, hogy ismerd meg fizikai korlátaidat és lelki
              egyensúlyt tudj magadban elérni, és minél pozitívabban átlendülj a
              konfliktushelyzeteken.
              <br />
              Mi egy családias csapat vagyunk, ezért is törekedünk arra, hogy
              jól érezd magad és szeress hozzánk járni.
              <br />
              <span className="font-semibold text-red-300">Célunk:</span> a
              mozgás, a jókedv, a stresszhelyzetek kezelése és a meditációs
              gyakorlatok értelmezése, használata, ami által el tudd érni a
              belső egyensúlyt lelkileg és fizikailag egyaránt.
            </p>
            <blockquote className="border-l-4 border-red-400 pl-4 italic text-red-200 font-semibold my-4">
              Mottónk: Soha ne másokat akarj legyőzni! Ismerd meg magad és a
              megtanultakat fordítsd jóra!
            </blockquote>
          </div>

          <h3 className="text-xl md:text-2xl text-gray-300 font-bold mb-4 mt-8 text-center">
            A harci technikák megértése és elsajátítása
          </h3>
          <div className="text-gray-200 text-lg md:text-xl leading-relaxed space-y-4 mb-8">
            <div>
              <span className="font-semibold text-red-300">
                Gyakorlati tanítások:
              </span>
              <ul className="list-disc list-inside mt-2 ml-6 space-y-1 text-gray-300">
                <li>Bemelegítések, nyújtások, erőnléti gyakorlatok</li>
                <li>Technikai elemek megtanulása (egyedül és párban)</li>
                <li>Meditációk, légzőgyakorlatok</li>
              </ul>
            </div>
            <div>
              <span className="font-semibold text-red-300">Alapok:</span> Minden
              kezdő először az alap harci állásokat, rúgásokat és ütéseket
              tanulja meg, erre építjük fel a kombinációs alapokat, azaz rúgások
              és ütések keverékét.
            </div>
            <div>
              Ha ezek már biztosan mennek, akkor jönnek az alap páros
              gyakorlatok, technikai elemek és ezt követik a kombinációs
              egyedüli és páros gyakorlatok. Később rátérünk a szituációs
              gyakorlatokra, ahol a megtanult önvédelmi technikákat be kell
              mutatni!
            </div>
            <div>
              <span className="font-semibold text-red-300">Kesztyűzés:</span>{" "}
              Alkalmanként szokott lenni, de csak és szigorúan a koordinációs
              képesség fejlesztésére, illetve hogy átérezze a tanuló, hogy egy
              esetleges támadás milyen, ne érje váratlanul.
            </div>
            <div>
              <span className="font-semibold text-red-300">Meditáció:</span> a
              záró része a gyakorlatoknak, illetve néhány mondatban át szoktuk
              beszélni, ki mit tanult meg, miken kell még csiszolni, miben kell
              fejlődni.
            </div>
            <div>
              Természetesen ennél átfogóbb a gyakorlatok és edzések menete.
            </div>
          </div>

          <div className="text-center mt-10">
            <p className="text-xl md:text-2xl text-red-400 font-bold mb-2">
              Köszönöm, hogy elolvastad!
            </p>
            <p className="text-lg text-gray-300 mb-4">
              Gyere és jelentkezz, legyél része a csapatunknak!
            </p>
            <p className="text-base text-gray-400">
              Egyensúly Magán Önvédelmi Sport Klub
              <br />
              <span className="font-semibold text-red-300">
                Kozma Zoltán
              </span>{" "}
              alapító oktató
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Methodika;
