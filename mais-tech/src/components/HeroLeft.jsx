import Button from "../components/Button";
import { BiArrowToRight } from "react-icons/bi";
import { motion } from "framer-motion";
const HeroLeft = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
      className="relative xl:w-2/5 flex flex-col justify-center items-start w-full max-xl:padding-x pt-28"
    >
      <p className="text-xl font-montserrat text-coral-blue">Always Remember</p>
      <h1 className="mt-10 font-palanquin text-[45px] max-sm:text-[72px] max-sm:leading-[82] font-bold">
        <span className="xl:bg-white xl:whitespace-nowrap relative z-10 pr-10">
          Our Priority is your product
        </span>
        <br />
        We Work With{" "}
        <span className="text-coral-blue inline-block mt-3">
          Latest Technologies
        </span>
      </h1>

      <p className="font-montserrat text-slate-gray  leading-8 mt-6 mb-14 sm:max-w-sm">
        Mais Tech curiosity,Innovation, and creativity
      </p>
      <div className="flex">
        <Button label="Talk to us" icon={<BiArrowToRight />} />
      </div>
    </motion.div>
  );
};

export default HeroLeft;
