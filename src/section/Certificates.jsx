import Certificate from "../components/Certificate";
import { myCertificates } from "../data/certificates";

const Certificates = () => {
  return (
    <section
      className="c-space relative mt-20 min-h-fit md:mt-30"
      id="certificates"
    >
      <h2 className="text-heading">My Certificates</h2>
      <div className="mt-12 h-[1px] w-full bg-gradient-to-r from-transparent via-neutral-700 to-transparent" />
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {myCertificates.map((certificate) => (
          <Certificate key={certificate.id} {...certificate} />
        ))}
      </div>
      <div className="mt-12 h-[1px] w-full bg-gradient-to-r from-transparent via-neutral-700 to-transparent" />
    </section>
  );
};

export default Certificates;
