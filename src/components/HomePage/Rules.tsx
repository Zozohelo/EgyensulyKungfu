import { motion } from "framer-motion";

const trainingRules = [
  "Olyan szerelésben jelenj meg, ami nem akadályozza a mozgást.",
  "Fekete rövid ujjú póló.",
  "Innivalót hozz magaddal.",
  "Váltócipő kötelező – ezt a Művelődési Központ szabályozza.",
  "Törülköző legyen nálad.",
  "Ha valamilyen betegséged van, jelezd felénk, ne titkold el! Így el tudjuk dönteni, vállaljuk-e az oktatásod.",
  "Az edzéseket sokszor Danyi Zoltán vezető edző vezeti – instrukcióit teljes mértékben el kell fogadni.",
  "Ha bármilyen okból elmész tőlünk, kérünk, normális keretek között, harag nélkül váljunk el. Senkire nem szeretnénk ráerőltetni semmit, örülünk, ha örömmel és teljes erőbedobással veszel részt!",
];

const appearanceRules = [
  "Tiszta, ápolt megjelenés.",
  "Józan gondolkodás.",
  "Igényesség önmagára és a környezetére.",
  "13 éves kortól lehet jelentkezni – fegyelmet elvárunk, szülői engedéllyel.",
  "Edzés előtt személyesen elbeszélgetünk.",
  "Magánoktatás, privát terembérlés – némi kiadást jelent.",
  "Nem vagyunk semmilyen szervezet tagjai.",
  "Nem képzünk él sportolókat, gladiátorokat, ketrec harcosokat! Kung Fu alapú utcai önvédelmet tanítunk, kezdőknek és haladóknak is.",
  "A magánoktatás szabályait be kell tartani! Aki ezt megszegi vagy zavarja a többieket, azonnal kizárjuk.",
  "Modern és tradicionális technikák, szituációs gyakorlatok.",
  "Oktatás magyarul, szakzsargon nélkül, nincs kötelező formagyakorlat, vizsga nincs, szintfelmérő van.",
  "Rendszeresen járóknak egyéni dicsérő oklevelet adunk!",
  "Köszönjük az érdeklődést az Egyensúly Magán Önvédelmi Sport Klub nevében!",
];

const Rules = () => {
  return (
    <section
      id="rules"
      className="w-full bg-gradient-to-b from-gray-800 via-gray-950 to-gray-800 py-16 px-4 md:px-12 lg:px-20"
    >
      <motion.div
        className="max-w-7xl mx-auto"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <div className="max-w-4xl mx-auto bg-gray-900/90 rounded-3xl shadow-2xl p-8 md:p-12">
          <h2 className="text-4xl md:text-5xl font-heading text-red-400 font-extrabold mb-4 text-center drop-shadow">
            Önvédelmi technikák egy jó csapatban!
          </h2>
          <p className="text-xl md:text-2xl text-gray-200 text-center mb-6 font-semibold">
            Nőknek és férfiaknak egyaránt
          </p>
          <div className="flex flex-col items-center gap-3 mb-8">
            <span className="text-lg md:text-xl text-red-300 bg-gray-800 px-4 py-2 rounded-full shadow">
              Minden kedden a Csiliben:{" "}
              <span className="font-bold">19-20 óra</span>
            </span>
          </div>
          <blockquote className="border-l-4 border-red-400 pl-4 italic text-red-200 font-semibold mb-8">
            Figyelem! Senki sem legyőzhetetlen – járd végig az utat, ismerd meg
            önmagad, soha ne másokat akarj legyőzni! Kérlek, ennek tudatában és
            elfogadásával jelentkezz!
          </blockquote>
          <div className="space-y-10 mb-10">
            <div>
              <h3 className="text-2xl text-red-400 font-bold mb-3">
                Edzésre vonatkozó szabályok
              </h3>
              <ul className="list-decimal list-inside space-y-2 text-gray-300 ml-3 md:ml-6">
                {trainingRules.map((rule, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {rule}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-2xl text-red-400 font-bold mb-3">
                Megjelenés, viselkedés, egyéb
              </h3>
              <ul className="list-decimal list-inside space-y-2 text-gray-300 ml-3 md:ml-6">
                {appearanceRules.map((rule, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {rule}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="text-center mt-8">
            <p className="text-lg md:text-xl text-red-300 font-semibold mb-1">
              Egyensúly Magán Önvédelmi Sport Klub
            </p>
            <p className="text-base text-gray-400">
              Köszönjük, hogy elolvastad!
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Rules;
