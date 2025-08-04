import { benefits } from "../constants";
import BenefitCard from "../components/BenefitCard";
import { useInView } from "framer-motion";
import { useRef } from "react";
const Benefits = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { on: true });
  return (
    <section
      ref={ref}
      style={{
        transform: isInView ? "none" : "translateX(-200px)",
        opacity: isInView ? 1 : 0,
        transition: "all 0.9s cubic-bezier(0.17, 0.55, 0.55, 1) 0.5s",
      }}
      className=" mb-20 w-full  py-12"
    >
      <div className="flex flex-col justify-center mb-12 items-center gap-5">
        <h2 className="text-4xl font-palanquin font-bold">
          Key Product{" "}
          <span className=" items-center text-coral-blue">Benefits</span>
        </h2>
      </div>
      <div className="flex max-container justify-self-center flex-wrap gap-9">
        {benefits.map((benefit) => (
          <BenefitCard key={benefit.label} {...benefit} />
        ))}
      </div>
    </section>
  );
};

export default Benefits;
