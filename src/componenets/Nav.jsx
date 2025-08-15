import { MenuIcon } from "lucide-react";
import { useState } from "react";
import { CgClose } from "react-icons/cg";
import { Link } from "react-router-dom";
import { cn } from "../lib/utils";
import { nav } from "../lib/imports";
import { motion, AnimatePresence } from "framer-motion";

const Nav = () => {
  const [isNavOpen, setisNavOpen] = useState(false);
  return (
    <nav className=" w-full mt-3 md:mt-5 md:mb-7 z-50 container">
      {/* Desktop */}
      <div className="hidden md:flex justify-around items-center py-6 px-8 glass max-w-[74rem] m-auto">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-white tracking-wide">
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
          "md:hidden fixed top-10 right-10 text-white bg-secondary/70 p-3 rounded-lg z-50",
          isNavOpen ? "hidden" : "block"
        )}
        onClick={() => setisNavOpen((prev) => !prev)}
      >
        <MenuIcon />
      </button>
      <AnimatePresence>
        {isNavOpen && (
          <motion.div
            className="md:hidden fixed inset-0 flex justify-center items-center z-50"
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
