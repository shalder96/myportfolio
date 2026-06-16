
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { IoCall } from "react-icons/io5";
import { MdAlternateEmail } from "react-icons/md";

import SocialLinks from "./SocialLinks";

const ContactInfo = ({ onShowForm, showForm }) => {
  return (
    <div className="flex flex-col items-center gap-8 text-center">
      {/* Intro */}
      <div>
        <p className="text-lg text-blue-400 md:text-xl">
          Based in Bengaluru, working worldwide.
        </p>

        <button
          type="button"
          onClick={onShowForm}
          className="mt-3 text-3xl font-extrabold text-blue-500 transition-all duration-300 md:text-5xl hover:text-blue-400"
        >
          Let's Work Together
        </button>
      </div>

      {/* Social Links */}

      <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8 mx-auto max-w-xl">
        <SocialLinks Icon={FaGithub} url="https://github.com/shalder96" />

        <SocialLinks
          Icon={FaLinkedin}
          url="https://www.linkedin.com/in/souravhalder1/"
        />

        <SocialLinks Icon={IoCall} url="tel:+917557899627" />

        <SocialLinks
          Icon={MdAlternateEmail}
          url="mailto:souravhalder17526@gmail.com"
        />
      </div>
    </div>
  );
};

export default ContactInfo;
