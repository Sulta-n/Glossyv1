import React from "react";
import IMG from "../assets/girl.jpg";

const Home = () => {
  return (
    <section className="container  w-full mx-auto">
      <div className="max-w-[74rem] m-auto glass w-full">
        <div className="grid md:grid-cols-[1fr_1fr]  py-16 px-20 gap-x-24">
          <div className=" shadow-2xl w-full">
            <img src={IMG} alt="" className="rounded-3xl w-full h-full" />
          </div>
          <div className="flex flex-col gap-y-4 text-left justify-center ">
            <h1 className="text-white  text-5xl font-bold tracking-tighter ">
              Welcome to the Future
            </h1>
            <p className="text-white leading[1.6rem] text-[1.2rem]">
              Experience cutting-edge morphisim design that brings depth and
              elegance to modern web interfaces.Clean,
              <br />
              translucent, and beautifully interactive.
            </p>
            <a href="">Learn More</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
