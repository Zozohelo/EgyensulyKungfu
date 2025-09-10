import { useState } from "react";
import { Menu, X } from "lucide-react";
// tölts be egy JSON animációt a public mappából vagy az assets-ből
import kungfuAnimation from "../../../public/assets/yinyang.json";
import Lottie from "lottie-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const menuItems = [
    { name: "Kezdőlap", link: "#home" },
    { name: "Rólunk", link: "#about" },
    { name: "Szabályok", link: "#rules" },
    { name: "Képek", link: "#photos" },
    { name: "Methodika", link: "#methodika" },

    { name: "Kapcsolat", link: "#contact" },
  ];

  return (
    <nav className="fixed w-full top-0 left-0 bg-gray-200 shadow-md z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6">
        {/* Logo */}
        <a href="#home" className="flex items-center space-x-2">
          <Lottie
            animationData={kungfuAnimation}
            loop={true}
            className="w-35 h-35"
          />
        </a>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-20 text-lg font-semibold">
          {menuItems.map((item) => (
            <li key={item.name}>
              <a
                href={item.link}
                className="text-gray-700 font-extrabold hover:text-blue-900 transition-colors duration-300"
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 text-gray-700"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="md:hidden bg-gray-200 shadow-md">
          <ul className="flex flex-col items-center py-4 space-y-8 text-lg font-medium">
            {menuItems.map((item) => (
              <li key={item.name}>
                <a
                  href={item.link}
                  onClick={() => setOpen(false)}
                  className="block text-gray-700 font-extrabold hover:text-red-600 transition-colors duration-300"
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
