import { ArrowRight, SquareArrowOutUpRight } from "lucide-react";
import { motion } from "motion/react";
import ProjectDetails from "./ProjectDetails";
import { useState } from "react";

const Project = ({
  index = 0,
  title,
  description,
  subDescription,
  href,
  image,
  tags,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const displayHost = href
    ? href.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : "localhost:5173";

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45, ease: "easeOut", delay: index * 0.08 }}
        className="from-midnight to-navy grid grid-cols-1 border border-white/20 bg-gradient-to-l shadow-[6px_6px_0px_#33c2cc] lg:grid-cols-12"
      >
        {/* Left Column: Project Info */}
        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-sand text-xs tracking-[0.2em] uppercase">
                PROJECT {String(index + 1).padStart(2, "0")}
              </span>
              <span className="bg-royal text-white rotate-1 border border-white/20 px-2 py-0.5 text-[10px] tracking-wider uppercase shadow-[2px_2px_0px_#030412]">
                FEATURED
              </span>
            </div>

            <h3 className="mt-3 text-2xl font-bold text-white md:text-3xl">
              {title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-neutral-300">
              {description}
            </p>

            {/* Tech Stack */}
            <div className="mt-5 flex flex-wrap gap-2.5">
              {tags.map((tag) => (
                <div
                  key={tag.id}
                  className="bg-primary/60 flex items-center gap-2 border border-white/15 px-2.5 py-1.5 text-xs text-neutral-200"
                >
                  {tag.path && (
                    <img
                      src={tag.path}
                      alt={tag.name}
                      className="size-4 object-contain"
                    />
                  )}
                  <span>{tag.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {href && (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-royal hover:bg-lavender inline-flex items-center gap-2 border border-white/20 px-4 py-2.5 text-xs font-medium tracking-wider text-white uppercase shadow-[4px_4px_0px_#030412] transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 active:shadow-none"
              >
                View Project
                <SquareArrowOutUpRight className="size-4" />
              </a>
            )}
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="bg-primary/70 hover:bg-storm/60 inline-flex cursor-pointer items-center gap-2 border border-white/20 px-4 py-2.5 text-xs font-medium tracking-wider text-neutral-200 uppercase shadow-[4px_4px_0px_#030412] transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:text-white active:translate-x-1 active:translate-y-1 active:shadow-none"
            >
              Read More
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>

        {/* Right Column: Retro Browser Frame Preview */}
        <div className="border-t border-white/15 bg-primary/40 p-4 sm:p-6 lg:col-span-7 lg:border-t-0 lg:border-l">
          <div className="border border-white/20 bg-primary shadow-[4px_4px_0px_#030412]">
            {/* Browser Top Bar */}
            <div className="bg-midnight flex items-center justify-between border-b border-white/15 px-3 py-2">
              <div className="flex items-center gap-1.5">
                <span className="bg-coral inline-block size-2.5" />
                <span className="bg-sand inline-block size-2.5" />
                <span className="bg-mint inline-block size-2.5" />
              </div>
              <span className="truncate px-3 text-[11px] text-neutral-400">
                {displayHost}
              </span>
              <span className="text-[10px] text-neutral-500">LIVE</span>
            </div>

            {/* Screenshot */}
            <div
              onClick={() => setIsOpen(true)}
              className="group relative aspect-[16/10] cursor-pointer overflow-hidden"
            >
              <img
                src={image}
                alt={title}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          </div>
        </div>
      </motion.div>

      {isOpen && (
        <ProjectDetails
          title={title}
          description={description}
          subDescription={subDescription}
          image={image}
          tags={tags}
          href={href}
          closeModal={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default Project;
