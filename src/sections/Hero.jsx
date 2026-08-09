import { motion } from "framer-motion";
import profile from "../assets/profile.webp";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center scroll-mt-32  overflow-hidden"
    >
      <div className="w-[90%] mx-auto flex flex-col md:flex-row items-center justify-between -mt-40  ">

        {/* ================= LEFT SIDE ================= */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-xl"
        >
          <motion.h1
            variants={itemVariants}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-[64px] font-extrabold leading-tight"
          >
            Hi, I’m{" "}
            <span className="bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
              Yousaf Abbas
            </span>
          </motion.h1>

          <motion.h2
            variants={itemVariants}
            transition={{ duration: 0.8 }}
            className="text-[34px] mt-6 text-gray-200 font-semibold"
          >
            Full Stack MERN Developer
          </motion.h2>

          <motion.p
            variants={itemVariants}
            transition={{ duration: 0.8 }}
            className="mt-6 text-gray-400 text-lg leading-relaxed"
          >
            Crafting exceptional digital experiences. Specialized in building
            scalable, secure, and user‑centric web applications using MongoDB,
            Express, React, and Node.js.
          </motion.p>

          {/* Buttons */}
          <motion.div
            variants={itemVariants}
            transition={{ duration: 0.8 }}
            className="flex gap-6 mt-8"
          >
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="px-6 py-3 rounded-full
                         bg-gradient-to-r from-purple-500 to-blue-500
                         shadow-lg"
            >
              View Projects
            </motion.a>

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="px-6 py-3 rounded-full
                         border border-purple-500
                         hover:bg-purple-500 hover:text-white
                         transition duration-300"
            >
              Contact Me
            </motion.a>
          </motion.div>
        </motion.div>

        {/* ================= RIGHT IMAGE ================= */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative mt-20 md:mt-0"
        >
          {/* Floating Animation */}
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="flex justify-center relative"
          >
            {/* Glow */}
            <div className="absolute w-80 h-80 rounded-full 
                            bg-gradient-to-r from-purple-500 to-blue-500 
                            blur-3xl opacity-30">
            </div>

            {/* Rotating Neon Ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute w-80 h-80 rounded-full 
                         border-2 border-transparent 
                         bg-gradient-to-r from-purple-500 via-blue-500 to-purple-500 
                         bg-[length:200%_200%]"
            />

            {/* Image Ring */}
            <div className="relative w-72 h-72 rounded-full p-1
                            bg-gradient-to-r from-purple-500 via-blue-500 to-purple-500">

              <div className="w-full h-full rounded-full overflow-hidden 
                              bg-[#0B0F19] border border-white/10">
                <img
                  src={profile}
                  alt="Developer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

          </motion.div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;