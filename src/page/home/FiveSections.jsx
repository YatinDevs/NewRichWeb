import React from "react";
import { motion } from "framer-motion";

const sections = [
  {
    title: "Technology Partner to a Shared Tomorrow",
    description: "Collaborating for success in a dynamic world",
    bg: "bg-gray-50",
  },
  {
    title: "Deep Learning Models",
    description: "Advanced AI systems for smarter decisions",
    bg: "bg-gray-100",
  },
  {
    title: "Digital Banking Solutions",
    description: "Modern, secure and scalable banking platforms",
    bg: "bg-gray-200",
  },
  {
    title: "Cybersecurity & Payments",
    description: "Secure transactions and data protection",
    bg: "bg-gray-300",
  },
  {
    title: "Strategic Consultancy",
    description: "Driving transformation with agility",
    bg: "bg-gray-400",
  },
];

const animation = {
  hidden: { opacity: 0, y: 80 },
  visible: { opacity: 1, y: 0 },
};

const FiveSections = () => {
  return (
    <div className="w-full">
      {sections.map((section, index) => (
        <motion.section
          key={index}
          className={`
            ${section.bg}
            sticky top-0
            min-h-screen
            flex items-center justify-center
            px-6
          `}
          style={{ zIndex: index + 1 }}
          variants={animation}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="max-w-4xl text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              {section.title}
            </h2>
            <p className="mt-6 text-lg md:text-xl text-gray-600">
              {section.description}
            </p>
          </div>
        </motion.section>
      ))}
    </div>
  );
};

export default FiveSections;
