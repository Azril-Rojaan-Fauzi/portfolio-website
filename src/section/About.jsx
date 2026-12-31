import { motion } from "motion/react";
import AboutCard from "../components/AboutCard";
import HobbyCard from "../components/HobbyCard";
import TimeZoneCard from "../components/TimeZoneCard";
import ContactCard from "../components/ContactCard";
import SkillCard from "../components/SkillCard";

const About = () => {
  return (
    <section className="c-space section-spacing">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="flex flex-wrap items-center gap-3"
      >
        <div>
          <p className="text-sand text-xs tracking-[0.2em] uppercase">
            01 / ABOUT
          </p>
          <h2 className="text-heading" id="about">
            About Me
          </h2>
        </div>
        <span className="bg-mint text-primary -rotate-2 border border-white/20 px-2.5 py-1 text-xs font-bold tracking-wider uppercase shadow-[3px_3px_0px_#030412]">
          AVAILABLE
        </span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
        className="mt-10 grid grid-cols-1 gap-4 md:auto-rows-[18rem] md:grid-cols-6"
      >
        {/* Grid 1 */}
        <AboutCard />

        {/* Grid 2 */}
        <HobbyCard />

        {/* Grid 3 */}
        <TimeZoneCard />

        {/* Grid 4 */}
        <ContactCard />

        {/* Grid 5 */}
        <SkillCard />
      </motion.div>
    </section>
  );
};

export default About;
