import { services } from "../constants";
import ServiceCard from "../components/ServiceCard";
const Services = () => {
  return (
    <section id="services" className=" max-container max-sm:mt-12">
      `{" "}
      <div className="flex flex-col justify-center items-center">
        `
        <h2 className="text-4xl font-palanquin font-bold mt-12">
          Our <span className="text-coral-blue">Services</span>
        </h2>
        <p className="lg:max-w-lg font-montserrat text-slate-gray">
          We provide you a super quality service. We can help you bring your
          product to life, whether it's a Designing or Full-Scale development.
          Our team handles all the technologies stuff.
        </p>
      </div>
      <div className="mt-16 grid lg:grid-cols-4 md:grid-cols-2 sm:grid-cols-1 grid-cols-1 sm:gap-4 gap-14">
        {services.map((service) => (
          <ServiceCard key={service.name} {...service} />
        ))}
      </div>
    </section>
  );
};

export default Services;
