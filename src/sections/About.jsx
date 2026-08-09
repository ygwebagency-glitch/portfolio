import { motion } from "framer-motion";
import profile from "../assets/profile.webp";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const About = () => {
  return (
    <section
      id="about"
      className="relative py-28 scroll-mt-32"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
        className="max-w-6xl mx-auto px-6"
      >
        {/* Main Glass Card */}
        <motion.div
          variants={itemVariants}
          transition={{ duration: 0.8 }}
          className="relative rounded-3xl border border-white/10 
                     bg-white/5 backdrop-blur-xl 
                     p-10 md:p-16
                     shadow-[0_0_60px_rgba(139,92,246,0.25)]"
        >
          <div className="grid md:grid-cols-2 gap-14 items-center">

            {/* ================= LEFT IMAGE ================= */}
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex justify-center"
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative group"
              >
                {/* Gradient Glow */}
                <div className="absolute -inset-1 rounded-3xl 
                                bg-gradient-to-br 
                                from-purple-500 
                                via-blue-500 
                                to-purple-500 
                                blur-lg opacity-60 
                                group-hover:opacity-100 
                                transition duration-500">
                </div>

                {/* Inner Card */}
                <div className="relative bg-[#0B0F19] p-6 rounded-3xl border border-white/10">
                  <img
                    src={profile}
                    alt="Profile"
                    className="w-64 md:w-72 rounded-2xl"
                  />
                </div>
              </motion.div>
            </motion.div>

            {/* ================= RIGHT CONTENT ================= */}
            <motion.div variants={containerVariants}>

              <motion.h2
                variants={itemVariants}
                transition={{ duration: 0.8 }}
                className="text-4xl md:text-5xl font-bold mb-6 
                           bg-gradient-to-r from-purple-400 to-blue-400 
                           bg-clip-text text-transparent"
              >
                About Me
              </motion.h2>

              <motion.p
                variants={itemVariants}
                transition={{ duration: 0.8 }}
                className="text-gray-300 leading-relaxed mb-8"
              >
                Well-written developer description about professional skills
                and experience. I specialize in building modern, responsive,
                and high-performance web applications. My focus is on
                creating clean UI, smooth user experience, and scalable
                frontend architecture using modern technologies.
              </motion.p>

              {/* Skills Badges */}
              <motion.div
                variants={containerVariants}
                className="flex flex-wrap gap-4"
              >
                {["React", "Node.js", "MongoDB", "Tailwind CSS"].map(
                  (skill, index) => (
                    <motion.span
                      key={index}
                      variants={itemVariants}
                      whileHover={{ scale: 1.08 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="px-5 py-2 rounded-xl border border-purple-500 
                                 text-purple-300
                                 shadow-[0_0_20px_rgba(168,85,247,0.6)]"
                    >
                      {skill}
                    </motion.span>
                  )
                )}
              </motion.div>

            </motion.div>

          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default About;