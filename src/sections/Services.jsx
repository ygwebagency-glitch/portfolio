import { motion } from "framer-motion";
import {
  FaGlobe,
  FaServer,
  FaMobileAlt,
  FaCode,
  FaPaintBrush,
} from "react-icons/fa";
import { SiMongodb } from "react-icons/si";

const services = [
  {
    title: "Custom Website Development",
    description:
      "Crafting bespoke, scalable websites optimized for performance and user experience.",
    icon: <FaGlobe />,
  },
  {
    title: "MERN Stack Applications",
    description:
      "Building dynamic single-page applications using the full MERN ecosystem.",
    icon: <FaCode />,
  },
  {
    title: "Responsive Web Design",
    description:
      "Ensuring seamless user engagement across all devices, sizes, and platforms.",
    icon: <FaMobileAlt />,
  },
  {
    title: "API Development",
    description:
      "Designing secure, robust, and documented RESTful and GraphQL APIs.",
    icon: <SiMongodb />,
  },
  {
    title: "Frontend UI Design",
    description:
      "Creating modern, intuitive, and visually stunning user interfaces.",
    icon: <FaPaintBrush />,
  },
  {
    title: "Backend Architecture",
    description:
      "Developing stable, efficient, and scalable backend systems.",
    icon: <FaServer />,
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

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0 },
};

const Services = () => {
  return (
    <section
      id="services"
      className="relative py-28 scroll-mt-32"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
        className="max-w-7xl mx-auto px-6"
      >
        {/* ================= Heading ================= */}
        <motion.div
          variants={itemVariants}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="text-blue-400 uppercase tracking-widest mb-3">
            Featured
          </p>
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            SERVICES
          </h2>
          <p className="text-gray-400 max-w-3xl mx-auto">
            Premium full-stack solutions tailored for performance,
            scalability, and innovation.
          </p>
        </motion.div>

        {/* ================= Cards Grid ================= */}
        <motion.div
          variants={containerVariants}
          className="grid md:grid-cols-3 gap-10"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              transition={{ duration: 0.6 }}
              whileHover={{ y: -10 }}
              className="group relative rounded-2xl p-[1px]
                         bg-gradient-to-br from-purple-500/40 via-blue-500/40 to-purple-500/40
                         hover:from-purple-500 hover:via-blue-500 hover:to-purple-500
                         transition duration-500"
            >
              <div className="bg-[#111827]/90 backdrop-blur-xl 
                              rounded-2xl p-8 border border-white/10
                              h-full flex flex-col transition duration-500">

                {/* Icon */}
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 6 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="text-4xl mb-6 text-purple-400 
                             group-hover:text-blue-400"
                >
                  {service.icon}
                </motion.div>

                {/* Title */}
                <h3 className="text-xl font-semibold mb-4">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-sm flex-grow">
                  {service.description}
                </p>

                {/* View Details */}
                <motion.div
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="mt-6"
                >
                  <a
                    href="#"
                    className="text-blue-400 text-sm 
                               hover:text-purple-400 
                               transition duration-300"
                  >
                    View Details →
                  </a>
                </motion.div>

              </div>
            </motion.div>
          ))}
        </motion.div>

      </motion.div>
    </section>
  );
};

export default Services;