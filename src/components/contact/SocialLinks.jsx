import { motion } from "framer-motion";

const SocialLinks = ({ Icon, url }) => {
  const isExternal = url.startsWith("http");

  return (
    <motion.a
      href={url}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      aria-label={Icon.displayName || "Social Link"}
      whileHover={{
        scale: 1.1,
        y: -5,
      }}
      whileTap={{
        scale: 0.95,
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 15,
      }}
      className="
        flex
        items-center
        justify-center
        w-16
        h-16
        rounded-2xl
        border
        border-slate-700
        bg-slate-900/40
        backdrop-blur-sm
        shadow-md
        hover:border-blue-500
        hover:shadow-[0_0_20px_rgba(59,130,246,0.3)]
        transition-all
        duration-300
      "
    >
      <Icon className="w-8 h-8 text-blue-500" />
    </motion.a>
  );
};

export default SocialLinks;
