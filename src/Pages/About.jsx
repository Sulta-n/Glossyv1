import { aboutNumCards } from "../lib/imports";

const About = () => {
  return (
    <section className="container w-full mx-auto max-w-[74rem] mt-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-y-7 gap-x-5">
        <div className="flex flex-col gap-y-10 glass px-6 py-12 text-left">
          <h1 className="font-bold tracking-wide text-4xl text-white mb-3.5">
            About Our Vision
          </h1>
          <p className="text-white font-semibold text-[1.1rem] leading-relaxed">
            We believe in creating digital experiences that feel natural and
            intuitive. Our glass morphism design philosophy combines
            transparency, depth, and subtle animations to create interfaces that
            users love to interact with.
          </p>
          <p className="text-white font-semibold text-[1.1rem] leading-relaxed">
            Founded in 2024, our team of designers and developers are passionate
            about pushing the boundaries of web design while maintaining
            accessibility and performance standards.
          </p>
          <p className="text-white font-semibold text-[1.1rem] leading-relaxed">
            Every project we undertake is crafted with attention to detail,
            ensuring that form follows function while never compromising on
            aesthetic beauty.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-2 gap-6  lg:place-content-center place-items-center">
          {aboutNumCards.map((card, i) => {
            return (
              <div key={i} className="glass w-[50%] lg:w-full px-4 py-7">
                <h1>{card.numbers}</h1>
                <p>{card.texts}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
