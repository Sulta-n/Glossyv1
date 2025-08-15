import { motion } from "framer-motion";
import { homeCards } from "../lib/imports";

const HomeCards = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {homeCards.map((card, i) => {
        const Icon = card.icon;
        return (
          <motion.div
            className="glass flex flex-col items-center py-5 px-8 gap-y-5"
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.03, y: -5 }}
            viewport={{ once: false, amount: "100%" }}
            transition={{
              opacity: { delay: i * 0.1, duration: 0.6, ease: "easeInOut" },
              scale: { duration: 0.2, ease: "easeIn" },
              y: { duration: 0.2, ease: "easeIn" },
            }}
          >
            <div className="p-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
              <Icon className="text-orange-400" size={25} />
            </div>
            <h2 className="text-white font-semibold text-2xl tracking-tight capitalize">
              {card.title}
            </h2>
            <p className="text-white ">{card.text}</p>
          </motion.div>
        );
      })}
    </div>
  );
};

export default HomeCards;
