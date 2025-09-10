import {
  FaPhone,
  FaEnvelope,
  FaFacebookF,
  FaMapMarkerAlt,
} from "react-icons/fa";
import clubLogo from "../../../public/images/logo.png";
import { motion } from "framer-motion";

const contactDetails = [
  {
    icon: <FaPhone className="text-green-600" size={22} />,
    label: "Telefon",
    value: "+36 20 584 9095",
    href: "tel:+36205849095",
  },
  {
    icon: <FaEnvelope className="text-gray-700" size={22} />,
    label: "Email",
    value: "ran1@freemail.hu",
    href: "mailto:ran1@freemail.hu",
  },
  {
    icon: <FaFacebookF className="text-blue-600" size={22} />,
    label: "Facebook",
    value: "Kozma Zoltán",
    href: "https://www.facebook.com/profile.php?id=100014899486201",
  },
  {
    icon: <FaMapMarkerAlt className="text-red-600" size={22} />,
    label: "Cím",
    value: "1201 Budapest, Baross utca 55",
    href: "https://maps.google.com/?q=Csili%20M%C5%B1vel%C5%91d%C3%A9si%20K%C3%B6zpont",
  },
];

const Contact = () => {
  return (
    <footer
      id="contact"
      className="w-full bg-gray-200 py-12 px-4 md:px-12 lg:px-20 "
    >
      <motion.div
        className="max-w-7xl mx-auto"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center lg:items-start gap-10">
          {/* Klub logó */}
          <div className="w-32 h-32 mb-6 lg:mb-0 flex-shrink-0 flex items-center justify-center">
            <img
              src={clubLogo}
              alt="Egyensúly Klub logó"
              className="w-full h-full object-contain rounded-2xl "
            />
          </div>
          {/* Elérhetőségek és ikonokkal felsorolás */}
          <div className="flex-1 w-full text-center lg:text-left space-y-3">
            <h2 className="text-2xl md:text-3xl font-heading text-red-900 font-bold mb-4">
              Kapcsolat
            </h2>
            <div className="mb-2">
              <span className="font-semibold text-blue-900 text-lg">
                Egyensúly Magán Önvédelmi Sport Klub
              </span>
            </div>
            <ul className="space-y-3 mt-4 mb-6">
              {contactDetails.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-center gap-3 text-gray-800 text-base justify-center lg:justify-start"
                >
                  <span className="flex items-center">{item.icon}</span>
                  <span className="font-semibold">{item.label}:</span>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={
                        item.label === "Facebook" || item.label === "Cím"
                          ? "_blank"
                          : undefined
                      }
                      rel="noopener noreferrer"
                      className="hover:text-red-800  transition"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <span>{item.value}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
          {/* Google Térkép */}
          <div className="w-full lg:w-1/3 h-64 rounded-2xl overflow-hidden">
            <iframe
              title="Csili Művelődési Központ térkép"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2697.5563221174377!2d19.0987291!3d47.4357566!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4741c2ac7afe1259%3A0x75acaeaab52d7c4f!2sCsili%20M%C5%B1vel%C5%91d%C3%A9si%20K%C3%B6zpont!5e0!3m2!1shu!2shu!4v1716034689871!5m2!1hu!2hu"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
        {/* Footer alsó sáv */}
        <div className="max-w-6xl mx-auto mt-12 border-t border-gray-700 pt-6 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Egyensúly Magán Önvédelmi Sport Klub
          &mdash; Minden jog fenntartva.
        </div>
      </motion.div>
    </footer>
  );
};

export default Contact;
