import { useInView } from "framer-motion";
import { useRef } from "react";
const SuperQuality = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { on: true });
  return (
    <section
      ref={ref}
      style={{
        transform: isInView ? "none" : "translateX(200px)",
        opacity: isInView ? 1 : 0,
        transition: "all 1s cubic-bezier(0.17, 0.55, 0.55, 1) 0.5s",
      }}
      id="about-us"
      className="flex justify-between items-center max-lg:flex-col gap-10 w-full max-container"
    >
      <div className="flex flex-1 flex-col mt-24">
        <h3 className="mt-10 font-palanquin text-4xl capitalize font-bold lg:max-w-lg">
          Who
          <span className="text-coral-blue"> Are</span>{" "}
          <span className="text-coral-blue">We?</span>
        </h3>

        <p className="mt-4 lg:max-w-lg info-text">
          Mais Tech is a company that is still at the startup stage. We provide
          to clients quality, affordable, and high- end Websites and
          Applications. Our plan is to help our clients to have more online
          presence and help them to increase their business activities.
        </p>
        <h5 className="mt-5 font-palanquin text-xl capitalize font-bold lg:max-w-lg">
          We Provide You
          <span className="text-coral-blue"> Super</span>{" "}
          <span className="text-coral-blue">Quality</span> Service
        </h5>
        <p className="mt-4 lg:max-w-lg info-text">
          We are committed to provide high quality web development and design,
          full functional, full supported and maintainable websites and
          Applications. It is our mission to ensure that the website and
          applications meet the requirements specified by the clients. Our
          client’s satisfaction is everything for us.
        </p>
      </div>

      <div className="flex-1 flex justify-center items-center mt-24">
        <img
          src="/startup2.png"
          alt="shoe8"
          width={670}
          height={622}
          className="object-contain"
        />
      </div>
    </section>
  );
};

export default SuperQuality;
