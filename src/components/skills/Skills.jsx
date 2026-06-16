import { useRef } from "react";

import Card from "./Card";
import Section from "../common/Section";
import SectionHeading from "../common/SectionHeading";

import { motion } from "framer-motion";
import { useGSAP } from "@gsap/react";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { techStack, techTools } from "../../data/skillsData";

gsap.registerPlugin(ScrollTrigger);

function Skills() {
  const skillsRef = useRef(null);

  useGSAP(
    () => {
      const cards = gsap.utils.toArray(".skill-cards");

      gsap.set(cards, {
        opacity: 0,
        y: 20,
      });

      gsap.to(cards, {
        opacity: 1,
        y: 0,

        duration: 0.6,
        stagger: 0.05,

        ease: "power2.out",

        scrollTrigger: {
          trigger: skillsRef.current,
          start: "top 85%",
          once: true,
        },
      });
    },
    { scope: skillsRef },
  );

  return (
    <Section id="skills">
      <div ref={skillsRef} className="flex flex-col items-center">
        <SectionHeading
          title="Technical Skills"
          subtitle="Technologies and tools I use to build modern web applications."
        />
        <div className="flex flex-col gap-10 mt-10 md:flex-row">
          <div className="flex flex-col items-center gap-5">
            <h3 className="text-xl font-semibold text-gray-200">
              Frontend & Backend
            </h3>
            <div className="grid grid-cols-3 gap-3 md:grid-cols-4">
              {techStack.map((skill) => (
                <div
                  key={skill.title}
                  className="skill-cards will-change-[transform,opacity]"
                >
                  <Card {...skill} />
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col items-center gap-5">
            <h3 className="text-xl font-semibold text-gray-200">
              Tools & Platforms
            </h3>
            <div className="grid grid-cols-3 gap-3 md:grid-cols-4">
              {techTools.map((tool) => (
                <div
                  key={tool.title}
                  className="skill-cards will-change-[transform,opacity]"
                >
                  <Card {...tool} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

export default Skills;
