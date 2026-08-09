import { motion } from "framer-motion";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const letter = {
  hidden: { y: 50, opacity: 0 },
  show: { y: 0, opacity: 1 },
};

const Preloader = () => {
  const text = "Yousaf Abbas";

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      className="fixed inset-0 z-[9999] 
                 bg-[#050816] 
                 flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Animated Background Glow */}
      <div className="absolute w-[600px] h-[600px] 
                      bg-gradient-to-r from-purple-600 to-blue-600 
                      blur-[150px] opacity-20 animate-pulse">
      </div>

      {/* Scanning Line */}
      <motion.div
        initial={{ x: "-100%" }}
        animate={{ x: "100%" }}
        transition={{ duration: 1.5 }}
        className="absolute top-0 left-0 w-full h-[2px] 
                   bg-gradient-to-r from-transparent via-purple-500 to-transparent"
      />

      {/* Animated Name */}
      <motion.h1
        variants={container}
        initial="hidden"
        animate="show"
        className="text-5xl md:text-6xl font-bold 
                   bg-gradient-to-r from-purple-500 to-blue-500 
                   bg-clip-text text-transparent flex"
      >
        {text.split("").map((char, index) => (
          <motion.span key={index} variants={letter}>
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="text-gray-400 mt-6 tracking-widest"
      >
        FULL STACK MERN DEVELOPER
      </motion.p>

      {/* Loading Bar */}
      <div className="relative w-64 h-[3px] bg-white/10 mt-10 overflow-hidden rounded-full">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 2 }}
          className="h-full 
                     bg-gradient-to-r from-purple-500 to-blue-500 
                     shadow-[0_0_20px_rgba(139,92,246,0.8)]"
        />
      </div>
    </motion.div>
  );
};

export default Preloader;