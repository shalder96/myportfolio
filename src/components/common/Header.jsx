import React, { useState, useEffect } from "react";
import { RxHamburgerMenu } from "react-icons/rx";
import { RxCross2 } from "react-icons/rx";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-scroll";

import { navItems } from "../../data/navigationData";
import profileImage from "../../assets/images/profile/profile-image2.jpg";

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <header
      id="header"
      role="banner"
      aria-label="Main header"
      className="md:fixed top-2 left-2 right-2 z-50 w-auto p-6 text-gray-300 border shadow-sm border-sourav-tint2 md:m-4 rounded-b-xl md:rounded-xl md:flex md:justify-between bg-sourav-dark1 shadow-gray-600/20 md:px-12"
    >
      <div className=" flex items-center justify-between">
        <h1 className="hidden font-semibold text-gray-100 md:inline font-merienda ">
          &lt;Sourav Halder/&gt;
        </h1>
        <div className="w-12 h-12 p-[3px] rounded-full md:hidden">
          <img
            src={profileImage || "https://via.placeholder.com/150"}
            alt="sourav's image"
            className="object-cover w-full h-full border-white rounded-full md:hidden"
          />
        </div>

        {/* hamburger menu  */}
        <button
          className="p-2 text-gray-300 transition-all duration-300 md:hidden"
          onClick={toggleMenu}
          aria-label="Toggle Menu"
          aria-expanded={isOpen}
          aria-controls="main-navigation"
        >
          {isOpen ? <RxCross2 size={22} /> : <RxHamburgerMenu size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            className="fixed inset-0 h-screen z-[999] flex flex-col items-center justify-center space-y-10 text-2xl font-semibold backdrop-blur-xl md:hidden bg-gradient-to-br from-sourav-tint1 via-sourav-tint2 to-sourav-DARK"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          >
            <ul className="space-y-8 text-center">
              {navItems.map((item) => (
                <li
                  key={item}
                  className="hover:text-[#A6E1FA] cursor-pointer transition"
                  onClick={toggleMenu}
                >
                  <Link
                    to={item.toLowerCase()}
                    spy={true}
                    smooth={true}
                    offset={-80}
                    duration={500}
                    activeClass="text-[#A6E1FA] font-semibold"
                    className="cursor-pointer text-gray-200 transition duration-300 hover:text-[#A6E1FA]"
                    onClick={toggleMenu}
                  >
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Desktop Menu  */}
      <nav className="hidden gap-8 md:flex" aria-label="Primary Navigation">
        {navItems.map((item) => (
          <Link
            key={item}
            to={item.toLowerCase()}
            spy={true}
            smooth={true}
            offset={-80}
            duration={500}
            activeClass="text-orange-500 font-semibold"
            className="cursor-pointer text-gray-200 transition-colors duration-300 hover:text-blue-400"
          >
            {item.charAt(0).toUpperCase() + item.slice(1)}
          </Link>
        ))}
      </nav>
    </header>
  );
}

export default Header;
