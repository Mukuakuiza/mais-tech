const ServiceCard = ({ imgURL, name, description }) => {
  return (
    <div className="flex flex-1 justify-center items-center border-2 rounded-lg flex-col w-full max:sm:w-full transform transition-transform duration-300 hover:scale-90">
      <img src={imgURL} alt={name} className="w-[380px] h-[350px] " />

      <h3 className="mt-2 text-2xl leading-normal font-semibold font-palanquin">
        {name}
      </h3>
      <p className="lg:max-w-lg  m-4 ml-4 font-montserrat text-slate-gray text-[15px] leading-normal">
        {description}
      </p>
    </div>
  );
};

export default ServiceCard;
