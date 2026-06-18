import { useState } from "react";

import Lottie from "lottie-react";
import Particles from "../backgrounds/Particles";
import animationData from "../../assets/animations/lottie/contactUs.json";

import Section from "../common/Section";
import SectionHeading from "../common/SectionHeading";

import ContactInfo from "./ContactInfo";
import ContactForm from "./ContactForm";

function Contact() {
  const [showForm, setShowForm] = useState(false);

  const handleShowForm = () => {
    setShowForm(true);
  };

  return (
    <Section id="contact" className="relative overflow-hidden">
      {/* Background  */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <Particles
          particleColors={["#ffffff"]}
          particleCount={100}
          particleSpread={10}
          speed={0.1}
          particleBaseSize={100}
          moveParticlesOnHover
          alphaParticles={false}
          disableRotation={false}
          pixelRatio={1}
        />
      </div>
      <SectionHeading
        title="Contact Me"
        subtitle="Let's discuss your project, collaboration opportunities, or just say hello."
      />
      <div className=" flex flex-col md:flex-row items-center md:items-start justify-between gap-12 mt-12">
        {/* Left Side */}
        <div className=" flex flex-col items-center md:items-start text-center md:text-left w-full md:w-1/2">
          {/* Lottie Animation */}
          <div className="flex justify-center md:justify-start mb-8">
            <div className="w-[180px] md:w-[250px]">
              <Lottie animationData={animationData} loop />
            </div>
          </div>

          <ContactInfo showForm={showForm} onShowForm={handleShowForm} />
        </div>

        {/* Right Side */}
        <div
          className="
      w-full
      md:w-1/2
      flex
      justify-center
    "
        >
          {showForm ? (
            <ContactForm />
          ) : (
            <div
              className="
          hidden
          md:flex
          w-full
          max-w-md
          min-h-[350px]
          items-center
          justify-center
          rounded-2xl
          border
          border-slate-700
          bg-slate-900/20
          backdrop-blur-sm
        "
            >
              <div className="text-center px-6">
                <h3 className="text-2xl font-semibold text-gray-200">
                  Ready to Connect?
                </h3>

                <p className="mt-3 text-gray-400 leading-relaxed">
                  Click
                  <span className="text-blue-400 mx-1">
                    "Let's Work Together"
                  </span>
                  to open the contact form and start a conversation.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}

export default Contact;
