import { ArrowRight, Award } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import CertificateDetails from "./CertificateDetails";

const SHADOW_VARIANTS = [
  "shadow-[4px_4px_0px_#33c2cc] hover:shadow-[6px_6px_0px_#57db96]",
  "shadow-[4px_4px_0px_#d6995c] hover:shadow-[6px_6px_0px_#ea4884]",
  "shadow-[4px_4px_0px_#5c33cc] hover:shadow-[6px_6px_0px_#7a57db]",
  "shadow-[4px_4px_0px_#57db96] hover:shadow-[6px_6px_0px_#33c2cc]",
];

const Certificate = ({
  index = 0,
  title,
  issuer,
  date,
  description,
  image,
  credentialUrl,
  tags,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const shadowClass = SHADOW_VARIANTS[index % SHADOW_VARIANTS.length];

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.4, ease: "easeOut", delay: index * 0.08 }}
        onClick={() => setIsOpen(true)}
        className={`from-midnight to-navy group flex cursor-pointer flex-col justify-between border border-white/20 bg-gradient-to-l transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 active:shadow-none ${shadowClass}`}
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-white/10">
          {image ? (
            <img
              src={image}
              alt={title}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="from-storm to-indigo flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-b text-neutral-400">
              <Award className="text-sand h-10 w-10" />
              <span className="text-xs tracking-wide uppercase">
                Certificate Preview
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col justify-between p-5">
          <div>
            <div className="text-sand flex items-center justify-between text-xs">
              <span>{issuer}</span>
              <span>{date}</span>
            </div>
            <p className="mt-2 text-lg leading-snug text-white md:text-xl">
              {title}
            </p>
          </div>

          <div className="mt-5 flex items-center justify-between">
            <div className="flex flex-wrap gap-3 text-xs text-neutral-400">
              {tags?.slice(0, 3).map((tag, index) => (
                <span key={index}>{tag}</span>
              ))}
            </div>
            <span className="hover-animation flex items-center gap-1 text-sm text-neutral-300">
              Detail
              <ArrowRight className="w-4" />
            </span>
          </div>
        </div>
      </motion.div>

      {isOpen && (
        <CertificateDetails
          title={title}
          issuer={issuer}
          date={date}
          description={description}
          image={image}
          credentialUrl={credentialUrl}
          tags={tags}
          closeModal={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default Certificate;
