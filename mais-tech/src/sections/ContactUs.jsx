import Button from "../components/Button";

const ContactUs = () => {
  return (
    <section
      id="contact-us"
      className="max-container flex mt-24 justify-between items-center max-lg:flex-col gap-10"
    >
      <h3 className="text-4xl leading-[68px] lg:max-w-md font-palanquin font-bold mt-36">
        Get more <span className="text-coral-blue">information </span>
        about our services and more.
      </h3>

      <div class="p-4 mx-auto max-w-2xl  font-[sans-serif] mt-36">
        <h2 className="text-4xl font-palanquin font-bold">
          Contact<span className="text-coral-blue"> us</span>
        </h2>
        <form className="mt-8 space-y-4">
          <input
            type="text"
            placeholder="Name"
            className="w-full rounded-md py-3 px-4 text-gray-800 bg-hero focus:bg-transparent text-sm outline-coral-blue"
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full rounded-md py-3 px-4 text-gray-800 bg-hero focus:bg-transparent text-sm outline-coral-blue"
          />
          <input
            type="text"
            placeholder="Subject"
            className="w-full rounded-md py-3 px-4 text-gray-800 bg-hero focus:bg-transparent text-sm outline-coral-blue"
          />
          <textarea
            placeholder="Message"
            rows="6"
            class="w-full rounded-md px-4 text-gray-800 bg-hero focus:bg-transparent text-sm pt-3 outline-coral-blue"
          ></textarea>

          <Button label="Send" fullWidth />
        </form>
      </div>
    </section>
  );
};

export default ContactUs;
