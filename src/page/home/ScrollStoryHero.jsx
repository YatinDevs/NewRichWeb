import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";
import { useRef, useState } from "react";
import { test } from "../../assets/index";

const steps = [
  { title: "Stage 1", color: "text-green-500", opacity: 0.25 },
  { title: "Stage 2", color: "text-teal-500", opacity: 0.5 },
  { title: "Stage 3", color: "text-blue-500", opacity: 0.75 },
  { title: "Stage 4", color: "text-green-600", opacity: 1 },
];

const ScrollStoryHero = () => {
  const ref = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // Smoothly interpolate opacity between steps
  const inputRange = steps.map((_, i) => i / (steps.length - 1));
  const outputRange = steps.map((s) => s.opacity);

  const imageOpacity = useTransform(scrollYProgress, inputRange, outputRange);

  // Update active index for text animations
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const index = Math.min(steps.length - 1, Math.floor(latest * steps.length));
    setActiveIndex(index);
  });

  return (
    <section ref={ref} className="relative min-h-[300vh] bg-[#f7fbfa]">
      {/* Sticky Container */}
      <div className="sticky top-0 h-screen w-full">
        <div className="relative h-full grid grid-cols-2 items-center px-16">
          {/* LEFT SIDE – IMAGE */}
          <div className="relative h-full flex items-center justify-center">
            <motion.img
              src={test}
              alt="Transformation"
              style={{ opacity: imageOpacity }}
              className="max-w-full max-h-[80%] object-contain"
            />
          </div>

          {/* RIGHT SIDE – TEXT */}
          <div className="relative z-10 flex justify-end">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-xl"
            >
              <h1 className="text-6xl font-bold text-gray-900 leading-tight">
                We{" "}
                <span className={steps[activeIndex].color}>
                  {steps[activeIndex].title}
                </span>
              </h1>

              <p className="mt-6 text-gray-600 text-lg">
                Your ally in technology, forging new paths with strategic
                insight and precision execution.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScrollStoryHero;
