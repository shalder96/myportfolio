import AboutImage from "./AboutImage";
import AboutContent from "./AboutContent";
import AboutStats from "./AboutStats";
import SectionHeading from "../common/SectionHeading";
import Section from "../common/Section";

const About = () => {
  return (
    <Section id="about">
      <SectionHeading
        title="About Me"
        subtitle="Get to know more about my journey, experience, and passion for web development."
      />
      <div className="flex flex-col md:flex-row md:items-start items-center justify-center mt-16 gap-16 ">
        <div className="flex justify-center md:justify-start">
          <AboutImage />
        </div>
        <div className="flex-1">
          <AboutContent />
        </div>
      </div>

      <div className="max-w-5xl mx-auto mt-20">
        <AboutStats />
      </div>
    </Section>
  );
};

export default About;
