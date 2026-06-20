import { useTypewriter, Cursor } from "react-simple-typewriter";
import CountUp from "react-countup";
import Lottie from "lottie-react";
import { motion } from "framer-motion";
import LightRays from "../backgrounds/LightRays"
import Section from "../common/Section";
import HiAvatar from "../../assets/animations/lottie/Hi_avatar.json";
import { typeWriterWords } from "../../data/homeData";
import { personalInfo } from "../../data/personalData";
import CTAButtons from "../../components/common/CTAButtons";

const Hero = () => {
  const [text] = useTypewriter({
    words: typeWriterWords,
    loop: true,
    typeSpeed: 70,
    deleteSpeed: 50,
    delaySpeed: 2000,
  });

  const experience = new Date().getFullYear() - personalInfo.startYear;

  return (
    <Section
      id="home"
      className="relative overflow-hidden flex items-center md:pt-24 min-h-screen"
    >
      {/* Background  */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <LightRays
          raysOrigin="top-center"
          raysColor="#ffffff"
          raysSpeed={1}
          lightSpread={0.5}
          rayLength={3}
          followMouse={true}
          mouseInfluence={0.1}
          noiseAmount={0}
          distortion={0}
          className="custom-rays"
          pulsating={false}
          fadeDistance={1}
          saturation={1}
        />
      </div>
      <div className="relative flex flex-col-reverse items-center justify-center gap-6 md:flex-row md:justify-between">
        <div className="flex flex-col w-full max-w-md gap-4 p-4 md:max-w-[60%] ">
          <h2 className="text-2xl font-semibold text-gray-300 md:text-5xl">
            Welcome to my
            <span className="ml-2 text-blue-500">portfolio!</span>
          </h2>

          <h2 className="text-xl font-semibold text-gray-300 md:text-4xl">
            I am,&nbsp;
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500">
              {text}
            </span>
            <Cursor cursorColor="#F7AB0A" />
          </h2>

          <p className="text-xl font-semibold text-gray-200 md:text-2xl text-wrap">
            Self-driven Frontend Developer with&nbsp;
            <span className="text-blue-500 border-b border-red-600 rounded-full border-light-50">
              <CountUp end={experience} duration={2} suffix="+" />
            </span>
            &nbsp;years of coding experience and growing expertise in React,
            passionate about building seamless and scalable web interfaces.
          </p>
          <CTAButtons />
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-center h-[200px] w-[200px] md:w-[300px]"
        >
          <div aria-label="Developer avatar animation">
            <Lottie animationData={HiAvatar} loop className="w-full" />
          </div>
        </motion.div>
      </div>
    </Section>
  );
};

export default Hero;
