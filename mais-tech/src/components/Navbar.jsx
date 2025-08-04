import { hamburger } from "../assets/icons";
import { navLinks } from "../constants";
import {useState} from 'react';
import { IoClose } from "react-icons/io5";
import { IoIosMenu } from "react-icons/io";
const Navbar = () => {
 
  const [isMobileOpen, setIsMobileOpen] = useState(false)

const toggleMobile = () =>{
  setIsMobileOpen(!isMobileOpen)
}

  return (
    <header className="padding-x fixed z-10 w-full bg-white/80">
      <nav className="flex justify-between items-center max-container">
        <a href="/">
          <img
            src="/maistech.png"
            alt="Logo"
            width={100}
            height={100}
            className="m-0 w-[100px] h-[100px] transform transition-transform duration-300 hover:scale-110"
          />
        </a>

        <ul className="flex-1 flex justify-center uppercase items-center gap-16 max-lg:hidden">
          {navLinks.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="font-montserrat leading-normal text-lg group relative w-max"
              >
                {item.label}
                <span class="absolute -bottom-1 left-0 w-0 transition-all duration-300 h-0.5 bg-[#0649a1] group-hover:w-full"></span>
              </a>
            </li>
          ))}
        </ul>

        <div className="lg:hidden">
          <button onClick={toggleMobile} className="cursor-pointer">
            {isMobileOpen ? <IoClose />  :<IoIosMenu />}
          </button>
        </div>
      </nav>
       {isMobileOpen && (
            <ul className=" w-full lg:hidden ">
          {navLinks.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="font-montserrat relative leading-normal block p-4 uppercase tracking-ti"
              >
                {item.label}
                <span class="absolute -bottom-1 left-0 w-0 transition-all duration-300 h-0.5 bg-[#0649a1] group-hover:w-full"></span>
              </a>
            </li>
          ))}
        </ul>
          )}
    </header>
  );
};

export default Navbar;
