import React from "react";
import { motion } from "framer-motion";
import IMG from "../assets/girl.jpg";
import HomeCards from "../componenets/HomeCards";

const Home = () => {
  return (
    <section className="container  w-full mx-auto">
      <div className="max-w-[74rem] m-auto  w-full">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr]  py-16 px-6 lg:px-20 lg:gap-x-24 gap-5 gap-y-12 glass mb-8">
          <div className=" flex justify-center items-center w-full h-full ">
            <img src={IMG} alt="" className="rounded-3xl w-full shadow-2xl" />
          </div>
          <div className="flex flex-col gap-y-4 md:items-start justify-center items-center">
            <h1 className="text-white text-3xl  lg:text-5xl font-bold tracking-tighter  ">
              Welcome to the Future
            </h1>
            <p className="text-white leading[1.6rem] text-[1.2rem] md:text-left">
              Experience cutting-edge morphisim design that brings depth and
              elegance to modern web interfaces.Clean,
              <br />
              translucent, and beautifully interactive.
            </p>
            <motion.a
              href=""
              className="glass w-fit px-4 py-3 rounded-lg text-white font-semibold text-[1rem] transition-all duration-300 hover:shadow-2xl"
              whileHover={{ y: -3.05 }}
              whileTap={{ y: 0.95 }}
            >
              Learn More
            </motion.a>
          </div>
        </div>

        <HomeCards />
      </div>
    </section>
  );
};

export default Home;
