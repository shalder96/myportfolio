import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
// import { Link } from "react-router-dom";
import { Link } from "react-scroll";

const Footer = () => {
  const year = new Date().getFullYear();

  const quickLinks = ["about", "projects", "skills", "contact"];

  const socialLinks = [
    {
      icon: <FaGithub size={22} />,
      href: "https://github.com/shalder96",
      label: "GitHub",
    },
    {
      icon: <FaLinkedin size={22} />,
      href: "https://linkedin.com/in/souravhalder1",
      label: "LinkedIn",
    },
    {
      icon: <FaEnvelope size={22} />,
      href: "mailto:souravhalder17526@gmail.com",
      label: "Email",
    },
  ];

  return (
    <>
      {/* Gradient Divider */}
      <div className="w-full h-[1px] mt-8 bg-gradient-to-r from-pink-500 via-yellow-500 to-purple-500 animate-gradient-x bg-[length:200%_200%] rounded-full" />

      {/* Footer Content */}
      <footer className="py-10 mx-auto mt-4 text-center text-gray-300 max-w-7xl">
        <div className="max-w-7xl px-4 mx-auto md:px-6 lg:px-8 grid gap-10 md:grid-cols-3">
          {/* Left Section */}
          <div className="px-4 text-center md:text-left">
            <h2 className="text-xl font-semibold text-white">Sourav Halder</h2>
            <p className="pb-4 text-sm text-gray-400">
              React • Tailwind CSS • JavaScript • Node.js
            </p>
            <p className="max-w-md mx-auto text-sm leading-relaxed md:mx-0">
              Passionate about building modern web applications with clean UI,
              responsive design, and scalable frontend architecture. Currently
              expanding into full-stack development with React and Node.js.
            </p>
          </div>

          {/* Middle Section */}
          <div className="px-4">
            <h3 className="mb-3 text-lg font-semibold text-white">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              {quickLinks.map((link) => (
                <li key={link}>
                  <Link
                    to={link}
                    spy={true}
                    smooth={true}
                    offset={-100}
                    duration={500}
                    className="cursor-pointer transition-colors duration-300 hover:text-blue-400"
                  >
                    {link.charAt(0).toUpperCase() + link.slice(1)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Section */}
          <div className="px-4 text-center md:text-right">
            <h3 className="mb-3 text-lg font-semibold text-white">
              Let's Connect
            </h3>
            <div className="flex justify-center space-x-5 text-xl md:justify-end">
              {socialLinks.map(({ icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="transition-all duration-300 hover:scale-110 hover:text-blue-400"
                >
                  {icon}
                </a>
              ))}
            </div>
            {/* Back To Top Link  */}
            <button
              onClick={() =>
                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                })
              }
              className="mt-8 text-sm text-blue-400 transition hover:text-blue-300"
            >
              ↑ Back to Top
            </button>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="pt-6 mt-10 text-xs text-gray-500 border-t border-gray-700">
          © {year} Sourav Halder · Built with React & Tailwind CSS
        </div>
      </footer>
    </>
  );
};

export default Footer;
