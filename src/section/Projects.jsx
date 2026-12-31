import { motion } from "motion/react";
import { Hammer } from "lucide-react";
import Project from "../components/Project";
import { myProjects } from "../data/projects";

const Projects = () => {
  return (
    <section
      className="c-space relative mt-20 min-h-fit md:mt-30"
      id="projects"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="flex flex-wrap items-center gap-3"
      >
        <div>
          <p className="text-sand text-xs tracking-[0.2em] uppercase">
            02 / PROJECTS
          </p>
          <h2 className="text-heading">My Projects</h2>
        </div>
        <span className="bg-royal text-white rotate-1 border border-white/20 px-2.5 py-1 text-xs font-bold tracking-wider uppercase shadow-[3px_3px_0px_#030412]">
          SHOWCASE
        </span>
      </motion.div>

      <div className="mt-8 h-[1px] w-full bg-gradient-to-r from-transparent via-neutral-700 to-transparent" />

      <div className="mt-10 flex flex-col gap-10">
        {myProjects.map((project, index) => (
          <Project key={project.id} index={index} {...project} />
        ))}

        {/* Blueprint / Coming Soon Wireframe Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="bg-primary/40 flex flex-col items-start justify-between gap-4 border-2 border-dashed border-white/20 p-6 sm:flex-row sm:items-center sm:p-8"
        >
          <div className="flex items-start gap-4">
            <div className="bg-midnight flex size-12 shrink-0 items-center justify-center border border-white/15">
              <Hammer className="text-sand size-5" />
            </div>
            <div>
              <span className="bg-sand text-primary inline-block -rotate-1 px-2 py-0.5 text-[11px] font-bold tracking-wider uppercase">
                NEXT PROJECT // IN PROGRESS
              </span>
              <h3 className="mt-2 text-xl font-bold text-white">
                More Projects Coming Soon
              </h3>
              <p className="mt-1 text-xs text-neutral-400 sm:text-sm">
                Currently building new web experiments and full-stack apps.
              </p>
            </div>
          </div>
          <span className="border border-white/15 px-3 py-1.5 text-xs tracking-widest text-neutral-400 uppercase">
            STATUS: BUILDING
          </span>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
