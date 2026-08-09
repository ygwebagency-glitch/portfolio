import { motion } from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaJs,
} from "react-icons/fa";
import { SiMongodb, SiTailwindcss, SiExpress } from "react-icons/si";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0 },
};

const listVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const listItemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0 },
};

const Skills = () => {
  return (
    <section
      id="skills"
      className="relative py-28 scroll-mt-32"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
        className="max-w-6xl mx-auto px-6"
      >
        {/* ================= Heading ================= */}
        <motion.div
          variants={cardVariants}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold 
                         bg-gradient-to-r from-purple-400 to-blue-400 
                         bg-clip-text text-transparent">
            Technical Expertise
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            I build scalable, high-performance web applications using
            modern frontend and backend technologies.
          </p>
        </motion.div>

        {/* ================= Cards Grid ================= */}
        <motion.div
          variants={containerVariants}
          className="grid md:grid-cols-3 gap-10"
        >
          {/* FRONTEND CARD */}
          <motion.div
            variants={cardVariants}
            whileHover={{ y: -8 }}
            transition={{ duration: 0.6 }}
            className="group relative bg-white/5 backdrop-blur-xl 
                       border border-white/10 
                       rounded-3xl p-8 
                       hover:border-purple-500
                       shadow-[0_0_40px_rgba(139,92,246,0.15)]"
          >
            <h3 className="text-2xl font-semibold mb-6 text-purple-400">
              Frontend Development
            </h3>

            <motion.ul
              variants={listVariants}
              className="space-y-4 text-gray-300"
            >
              {[
                { icon: <FaHtml5 className="text-orange-500" />, label: "HTML5" },
                { icon: <FaCss3Alt className="text-blue-500" />, label: "CSS3" },
                { icon: <FaJs className="text-yellow-400" />, label: "JavaScript" },
                { icon: <FaReact className="text-cyan-400" />, label: "React.js" },
                { icon: <SiTailwindcss className="text-sky-400" />, label: "Tailwind CSS" },
              ].map((item, index) => (
                <motion.li
                  key={index}
                  variants={listItemVariants}
                  className="flex items-center gap-3"
                >
                  <motion.span
                    whileHover={{ scale: 1.2 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    {item.icon}
                  </motion.span>
                  {item.label}
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {/* BACKEND CARD */}
          <motion.div
            variants={cardVariants}
            whileHover={{ y: -8 }}
            transition={{ duration: 0.6 }}
            className="group relative bg-white/5 backdrop-blur-xl 
                       border border-white/10 
                       rounded-3xl p-8 
                       hover:border-blue-500
                       shadow-[0_0_40px_rgba(59,130,246,0.15)]"
          >
            <h3 className="text-2xl font-semibold mb-6 text-blue-400">
              Backend Development
            </h3>

            <motion.ul
              variants={listVariants}
              className="space-y-4 text-gray-300"
            >
              {[
                { icon: <FaNodeJs className="text-green-500" />, label: "Node.js" },
                { icon: <SiExpress className="text-gray-300" />, label: "Express.js" },
                { icon: <FaJs className="text-yellow-400" />, label: "REST APIs" },
              ].map((item, index) => (
                <motion.li
                  key={index}
                  variants={listItemVariants}
                  className="flex items-center gap-3"
                >
                  <motion.span
                    whileHover={{ scale: 1.2 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    {item.icon}
                  </motion.span>
                  {item.label}
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {/* DATABASE CARD */}
          <motion.div
            variants={cardVariants}
            whileHover={{ y: -8 }}
            transition={{ duration: 0.6 }}
            className="group relative bg-white/5 backdrop-blur-xl 
                       border border-white/10 
                       rounded-3xl p-8 
                       hover:border-green-500
                       shadow-[0_0_40px_rgba(34,197,94,0.15)]"
          >
            <h3 className="text-2xl font-semibold mb-6 text-green-400">
              Database & Tools
            </h3>

            <motion.ul
              variants={listVariants}
              className="space-y-4 text-gray-300"
            >
              {[
                { icon: <SiMongodb className="text-green-400" />, label: "MongoDB" },
                { icon: <FaReact className="text-cyan-400" />, label: "Vite" },
                { icon: <SiTailwindcss className="text-sky-400" />, label: "Tailwind CLI" },
              ].map((item, index) => (
                <motion.li
                  key={index}
                  variants={listItemVariants}
                  className="flex items-center gap-3"
                >
                  <motion.span
                    whileHover={{ scale: 1.2 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    {item.icon}
                  </motion.span>
                  {item.label}
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

        </motion.div>
      </motion.div>
    </section>
  );
};

export default Skills;