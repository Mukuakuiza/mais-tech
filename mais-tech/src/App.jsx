import {
  Hero,
  Services,
  AboutUs,
  Benefits,
  ContactUs,
  Footer,
} from "./sections";
import Navbar from "./components/Navbar";
export default function App() {
  return (
    <main className="relavtive">
      <Navbar />
      <section className="xl:padding-l wide:padding-r padding-b">
        <Hero />
      </section>
      <section className="padding ">
        <Services />
      </section>
      <section className="padding-x bg-hero py-10">
        <Benefits />
      </section>
      <section className="padding">
        <AboutUs />
      </section>
      <section className="w-full padding-x bg-pale-blue   sm:py-32 py-16">
        <ContactUs />
      </section>
    <section className=" text-white padding-x bg-black padding-t pb-8">
        <Footer />
      </section> 
    </main>
  );
}
