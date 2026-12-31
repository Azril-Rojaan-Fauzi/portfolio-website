import { motion } from "motion/react";
import Certificate from "../components/Certificate";
import { myCertificates } from "../data/certificates";

const Certificates = () => {
  return (
    <section
      className="c-space relative mt-20 min-h-fit md:mt-30"
      id="certificates"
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
            03 / CERTIFICATES
          </p>
          <h2 className="text-heading">My Certificates</h2>
        </div>
        <span className="bg-sand text-primary -rotate-2 border border-white/20 px-2.5 py-1 text-xs font-bold tracking-wider uppercase shadow-[3px_3px_0px_#030412]">
          {myCertificates.length} EARNED
        </span>
      </motion.div>

      <div className="mt-8 h-[1px] w-full bg-gradient-to-r from-transparent via-neutral-700 to-transparent" />

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {myCertificates.map((certificate, index) => (
          <Certificate key={certificate.id} index={index} {...certificate} />
        ))}
      </div>
    </section>
  );
};

export default Certificates;
