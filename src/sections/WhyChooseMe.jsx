import { motion } from "framer-motion";
import {
  FaCode,
  FaRocket,
  FaThumbsUp,
  FaServer,
  FaTachometerAlt,
} from "react-icons/fa";
import { MdArchitecture } from "react-icons/md";

const features = [
  {
    title: "Clean Code",
    description:
      "Well-structured, readable, maintainable codebases.",
    icon: <FaCode />,
  },
  {
    title: "Scalable Architecture",
    description:
      "Design for growth, high traffic & future-proofing.",
    icon: <MdArchitecture />,
  },
  {
    title: "Fast Delivery",
    description:
      "Agile workflows, meeting deadlines efficiently.",
    icon: <FaRocket />,
  },
  {
    title: "Client Satisfaction",
    description:
      "Exceeding expectations, building long-term partnerships.",
    icon: <FaThumbsUp />,
  },
  {
    title: "Secure Backend",
    description:
      "Robust security, data protection, threat prevention.",
    icon: <FaServer />,
  },
  {
    title: "Performance Optimized",
    description:
      "Fast load times, smooth user experience.",
    icon: <FaTachometerAlt />,
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0 },
};

const WhyChooseMe = () => {
  return (
    <section
      id="why"
      className="relative py-28 bg-[#0B0F19] text-white overflow-hidden scroll-mt-32"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
        className="max-w-7xl mx-auto px-6"
      >
        {/* Heading */}
        <motion.div
          variants={cardVariants}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            WHY CHOOSE ME
          </h2>
          <p className="text-gray-400 text-lg">
            Expert Full-Stack Development
          </p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          variants={containerVariants}
          className="grid md:grid-cols-3 gap-10"
        >
          {features.map((item, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              transition={{ duration: 0.6 }}
              whileHover={{ y: -8 }}
              className="group relative rounded-2xl p-[1px]
                         bg-gradient-to-br from-purple-500/40 via-blue-500/40 to-purple-500/40
                         hover:from-purple-500 hover:via-blue-500 hover:to-purple-500
                         transition duration-500"
            >
              <div className="bg-[#111827]/90 backdrop-blur-xl
                              rounded-2xl p-8 h-full
                              border border-white/10
                              transition duration-500">

                {/* Icon */}
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="text-4xl mb-6 text-purple-400 group-hover:text-blue-400"
                >
                  {item.icon}
                </motion.div>

                {/* Title */}
                <h3 className="text-xl font-semibold mb-4">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-sm leading-relaxed">
                  {item.description}
                </p>

              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default WhyChooseMe;