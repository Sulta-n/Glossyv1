import { Link } from "react-router-dom";
import { nav } from "../lib/imports";

const Footer = () => {
  return (
    <footer className="container m-auto mt-7 ">
      <div className="flex flex-col glass p-6 max-w-[74rem] m-auto">
        <div className="flex flex-col gap-y-3 lg:flex-row gap-x-4 items-center justify-center w-full">
          {nav.map((item, i) => (
            <Link to={item.to} className="text-white text-[1rem]">
              {item.name}
            </Link>
          ))}
        </div>
        <div className="w-[80%] h-[.1rem] bg-white flex items-center justify-center m-auto my-2" />
        <div>
          <p className="text-white text-center text-[.9rem]">
            © 2025 Glossy Touch. All rights reserved. Crafted with modern web
            technologies. Provided by TemplateMo
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
