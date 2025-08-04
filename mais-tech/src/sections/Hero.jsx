import HeroLeft from "../components/HeroLeft";
import { motion } from "framer-motion";

const gridContainerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.25,
    },
  },
};

const Hero = () => {
  return (
    <motion.section
      variants={gridContainerVariants}
      initial="hidden"
      animate="show"
      id="home"
      className="flex w-full flex-col justify-center min-h-screen max-container gap-10  xl:flex-row"
    >
      <HeroLeft />

      <motion.div
        initial={{ opacity: 0, y: -100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
        className=" relative flex-1 flex justify-center items-center xl:min-h-screen max-xl:py-40 bg-primary bg-hero bg-cover bg-center"
      >
        <img
          src="/coding-2-31.png"
          alt="image"
          width={620}
          height={500}
          className="object-contain relative z-10"
        />
      </motion.div>
    </motion.section>
  );
};

export default Hero;
