import { motion } from "framer-motion";
import aboutSectionImage from "../../assets/images/about/about-image.jpg";

const AboutImage = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, zIndex: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        duration: 0.8,
        ease: "easeOut",
      }}
     
      className="relative hidden md:flex w-60 h-60 p-[3px] rounded-full border border-green-400"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden rounded-full md:flex animate-spin-slow bg-gradient-to-tr from-pink-500 via-purple-500 to-blue-500"
      />

      <img
        src={aboutSectionImage}
        alt="Portrait of Sourav Halder"
        className="relative z-50 hidden object-cover w-full h-full rounded-full md:flex"
      />
    </motion.div>
  );
};

export default AboutImage;