// components/Hero.jsx
import { motion } from "framer-motion";

const shapes = [
  {
    size: 380,
    color: "#86eeff",
    opacity: 0.25,
    delay: 0,
  },
  {
    size: 420,
    color: "#8cdaff",
    opacity: 0.35,
    delay: 0.4,
  },
  {
    size: 460,
    color: "#74c4ff",
    opacity: 0.45,
    delay: 0.8,
  },
];

const Herosection = () => {
  return (
    <section className="relative min-h-screen bg-[#f7fbfa] overflow-hidden flex items-center justify-center">
      {/* Background Half → Full Circles */}
      <div className="absolute inset-0 flex items-center justify-center gap-14">
        {shapes.map((shape, index) => (
          <motion.div
            key={index}
            initial={{
              clipPath: "inset(0 50% 0 0)",
              opacity: 0,
            }}
            animate={{
              clipPath: "inset(0 0% 0 0)",
              opacity: shape.opacity,
            }}
            transition={{
              delay: shape.delay,
              duration: 1,
              ease: "easeInOut",
            }}
            style={{
              width: shape.size,
              height: shape.size,
              background: `${shape.color}`,
            }}
            className="rounded-full"
          />
        ))}
      </div>

      {/* Center Text */}
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.2, duration: 0.9 }}
        className="relative z-10 text-center px-6"
      >
        <h1 className="text-4xl md:text-8xl font-bold text-gray-900 leading-tight">
          Empowering Businesses <br /> Through Technology
        </h1>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.8 }}
        className="absolute bottom-10"
      >
        <div
          style={{
            borderColor: "#0dc0de",
            background:
              "linear-gradient(135deg, #0dc0de20, #0a95d720, #127cc920)",
          }}
          className="w-16 h-16 rounded-full border flex items-center justify-center"
        >
          <span
            style={{ color: "#0a95d7" }}
            className="animate-bounce text-2xl"
          >
            ↓
          </span>
        </div>
      </motion.div>
    </section>
  );
};

export default Herosection;
