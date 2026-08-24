import { motion } from "framer-motion";
import project1 from "../assets/projects/project1.webp";
import project2 from "../assets/projects/project2.webp";
import project3 from "../assets/projects/project3.webp";
import project4 from "../assets/projects/project4.webp";

const projects = [
  {
    title: "MediStore Platform",
    description:
      "A modern online pharmacy with secure ordering, medicine search, prescription uploads, and admin dashboard.",
    image: project1,
    tech: ["MongoDB", "Express", "React", "Node.js", "Redux", "Stripe", "JWT"],
    live: "#",
    github: "#",
  },
  {
    title: "Waffle House Clone",
    description:
      "A full-featured restaurant platform with online ordering, menu browsing, authentication, and admin dashboard.",
    image: project2,
    tech: ["MongoDB", "Express", "React", "Node.js", "Chart.js"],
    live: "https://yousafdev.netlify.app/",
    github: "https://github.com/ygwebagency-glitch/waffle-house",
  },
  {
    title: "CloneVoice AI",
    description:
      "A modern AI voice platform with text-to-speech generation, voice selection, authentication, and responsive design.",
    image: project3,
    tech: ["MongoDB", "Express", "React", "Node.js", "Socket.io"],
    live: "#",
    github: "#",
  },
  {
    title: "Aura & Attire",
    description:
      "A full-featured fashion and beauty store with secure shopping, user authentication, product management, and modern interface.",
    image: project4,
    tech: ["MongoDB", "Express", "React", "Node.js", "JWT"],
    live: "#",
    github: "#",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0 },
};

const tagContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const tagVariant = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1 },
};

const Projects = () => {
  return (
    <section
      id="projects"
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
          variants={cardVariants}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            FEATURED PROJECTS
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Showcasing advanced full-stack MERN applications developed
            for performance, scalability, and modern user experience.
          </p>
        </motion.div>

        {/* ================= Projects Grid ================= */}
        <motion.div
          variants={containerVariants}
          className="grid md:grid-cols-2 gap-12"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              transition={{ duration: 0.7 }}
              whileHover={{ y: -10 }}
              className="group relative rounded-2xl p-[1px]
                         bg-gradient-to-br from-purple-500/40 via-blue-500/40 to-purple-500/40
                         hover:from-purple-500 hover:via-blue-500 hover:to-purple-500
                         transition duration-500"
            >
              <div className="bg-[#111827]/90 backdrop-blur-xl 
                              rounded-2xl p-6 border border-white/10 
                              h-full flex flex-col transition duration-500">

                {/* Image */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                  className="overflow-hidden rounded-xl mb-6"
                >
                  <motion.img
                      src={project.image}
                      alt={project.title}
                     whileHover={{ scale: 1.1 }}
                      transition={{
                      duration: 0.8,
                      ease: [0.25, 0.1, 0.25, 1], // premium cubic bezier
                        }}
                      className="rounded-xl w-full"
                     />
                </motion.div>

                {/* Title */}
                <h3 className="text-2xl font-semibold mb-3">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-sm mb-5 flex-grow">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <motion.div
                  variants={tagContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="flex flex-wrap gap-2 mb-6"
                >
                  {project.tech.map((tech, i) => (
                    <motion.span
                      key={i}
                      variants={tagVariant}
                      className="px-3 py-1 text-xs rounded-full 
                                 bg-white/5 border border-white/10 
                                 text-gray-300"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </motion.div>

                {/* Buttons */}
                <div className="flex gap-4 mt-auto">
                  <motion.a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-5 py-2 rounded-lg 
                               bg-gradient-to-r from-purple-500 to-blue-500
                               text-sm"
                  >
                    Live Demo
                  </motion.a>

                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-5 py-2 rounded-lg 
                               border border-blue-400 text-blue-400
                               hover:bg-blue-400 hover:text-black
                               transition text-sm"
                  >
                    GitHub Repo
                  </motion.a>
                </div>

              </div>
            </motion.div>
          ))}
        </motion.div>

      </motion.div>
    </section>
  );
};

export default Projects;