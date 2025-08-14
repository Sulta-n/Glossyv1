import { MenuIcon } from "lucide-react";
import { useState } from "react";
import { CgClose } from "react-icons/cg";
import { Link } from "react-router-dom";
import { cn } from "../lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const nav = [
  {
    name: "Home",
    to: "/",
  },
  {
    name: "About",
    to: "/about",
  },
  {
    name: "Services",
    to: "/services",
  },
  {
    name: "Contact",
    to: "/contact",
  },
];

const Nav = () => {
  const [isNavOpen, setisNavOpen] = useState(false);
  return (
    <nav className=" w-full mt-3 md:mt-5 md:mb-7 z-50">
      {/* Desktop */}
      <div className="hidden md:flex justify-between items-center py-6 px-8 glass max-w-[74rem] m-auto">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-wide">
            Glossy Touch
          </h1>
        </div>
        <ul className="flex items-center justify-center gap-x-7">
          {nav.map((item, i) => (
            <li key={i} className="p-3 border-b border-white rounded-lg ">
              <Link
                to={item.to}
                className="font-medium
             text-white text-2xl"
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      {/* Mobile */}
      <button
        className={cn(
          "md:hidden fixed top-10 right-10 text-white bg-secondary/70 p-3 rounded-lg",
          isNavOpen ? "hidden" : "block"
        )}
        onClick={() => setisNavOpen((prev) => !prev)}
      >
        <MenuIcon />
      </button>
      <AnimatePresence>
        {isNavOpen && (
          <motion.div
            className="md:hidden fixed inset-0 flex justify-center items-center "
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              className=" flex flex-col gap-y-7  h-[90vh] glass items-center w-[90%] p-6"
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              transition={{ duration: 0.5 }}
            >
              <div className="mb-24 flex items-center justify-evenly  gap-x-9 w-full">
                <h1 className="font-semibold text-3xl text-white tracking-wide">
                  Glossy Touch{" "}
                </h1>
                <button
                  className="text-white font-bold text-3xl"
                  onClick={() => setisNavOpen(false)}
                >
                  <CgClose size={34} />
                </button>
              </div>
              <ul className=" flex flex-col gap-y-6  w-full">
                {nav.map((item, i) => (
                  <motion.li
                    className="p-3 bg-NavMobile/30 w-full rounded-md backdrop-blur-sm"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    transition={{
                      duration: 0.5,
                      delay: i * 0.1,
                      ease: "easeInOut",
                    }}
                    key={i}
                  >
                    <Link
                      to={item.to}
                      className="text-2xl text-white font-semibold tracking-wide"
                    >
                      {item.name}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Nav;
