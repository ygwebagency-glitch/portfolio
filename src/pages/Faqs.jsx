import { motion } from "framer-motion";

const Faqs = () => {
  return (
    <section className="min-h-screen bg-[#0B0F19] text-white py-36 pb-10">
      <div className="max-w-4xl mx-auto px-6">

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold mb-12 text-center"
        >
          Frequently Asked Questions
        </motion.h1>

        <div className="space-y-8">

          <div className="bg-white/5 p-6 rounded-xl border border-white/10 backdrop-blur-xl">
            <h3 className="font-semibold mb-3">
              What services do you offer?
            </h3>
            <p className="text-gray-400">
              I provide full-stack MERN development including frontend,
              backend, API integration, and deployment.
            </p>
          </div>

          <div className="bg-white/5 p-6 rounded-xl border border-white/10 backdrop-blur-xl">
            <h3 className="font-semibold mb-3">
              How long does a project take?
            </h3>
            <p className="text-gray-400">
              Depending on scope, small projects take 1–3 weeks while
              larger systems may take 1–3 months.
            </p>
          </div>

          <div className="bg-white/5 p-6 rounded-xl border border-white/10 backdrop-blur-xl">
            <h3 className="font-semibold mb-3">
              Do you provide ongoing support?
            </h3>
            <p className="text-gray-400">
              Yes, I provide maintenance, updates, and scaling support.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Faqs;