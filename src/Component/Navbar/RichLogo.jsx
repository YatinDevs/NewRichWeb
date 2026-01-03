// Update this import path based on where your logo is located
import { motion } from "framer-motion";
import { logo } from "../../assets";

const RichLogo = ({ className = "" }) => {
  return (
    <motion.div
      className={`flex items-center gap-2 ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 1 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <img
          src={logo}
          alt="Rich System Solutions Logo"
          className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32"
          style={{
            maxWidth: "100%",
            height: "auto",
          }}
          loading="eager"
        />
      </motion.div>
    </motion.div>
  );
};

export default RichLogo;
