import { Award, SquareArrowOutUpRight, X } from "lucide-react";
import { motion } from "motion/react";

const CertificateDetails = ({
  title,
  issuer,
  date,
  description,
  image,
  credentialUrl,
  tags,
  closeModal,
}) => {
  return (
    <div
      className="fixed inset-0 z-50 flex h-full w-full items-center justify-center overflow-hidden p-4 backdrop-blur-sm"
      onClick={closeModal}
    >
      <motion.div
        className="from-midnight to-navy relative w-full max-w-2xl border border-white/20 bg-gradient-to-l shadow-[8px_8px_0px_#5c33cc]"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={closeModal}
          aria-label="Close modal"
          className="bg-midnight absolute top-5 right-5 z-10 cursor-pointer border border-white/20 p-2 shadow-[3px_3px_0px_#030412] transition-all hover:bg-gray-700 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
        >
          <X className="h-6 w-6" />
        </button>

        {image ? (
          <img
            src={image}
            alt={title}
            className="max-h-[60vh] w-full object-contain bg-primary/50"
          />
        ) : (
          <div className="from-storm to-indigo flex aspect-[16/9] w-full flex-col items-center justify-center gap-3 bg-gradient-to-b text-neutral-400">
            <Award className="text-sand h-12 w-12" />
            <span className="text-sm">Tambahkan gambar di src/data/certificates.js</span>
          </div>
        )}

        <div className="p-5">
          <div className="text-sand mb-1 flex items-center justify-between text-sm">
            <span>{issuer}</span>
            <span>{date}</span>
          </div>
          <h5 className="mb-2 text-xl font-bold text-white md:text-2xl">
            {title}
          </h5>
          {description && (
            <p className="mb-3 text-sm text-neutral-400 md:font-normal">
              {description}
            </p>
          )}

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <div className="text-sand flex flex-wrap gap-3 text-sm">
              {tags?.map((tag, index) => (
                <span key={index}>{tag}</span>
              ))}
            </div>
            {credentialUrl && (
              <a
                className="hover-animation inline-flex cursor-pointer items-center gap-1 font-medium"
                href={credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                View Credential
                <SquareArrowOutUpRight className="w-4" />
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default CertificateDetails;
