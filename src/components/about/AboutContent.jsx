import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { aboutText } from "../../data/aboutData";

const AboutContent = () => {
  const scrollRef = useRef(null);
  const isInView = useInView(scrollRef, { once: true });
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      ref={scrollRef}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className=""
    >
      <p
        className={` mt-4 text-lg leading-relaxed text-gray-300 transition-all duration-300 ${expanded ? "" : "line-clamp-6"}`}
      >
        {aboutText}
      </p>
      <button
        onClick={() => setExpanded(!expanded)}
        className="mt-4 text-red-500 hover:text-red-400"
      >
        {expanded ? "Read Less" : "Read More"}
      </button>
    </motion.div>
  );
};

export default AboutContent;
