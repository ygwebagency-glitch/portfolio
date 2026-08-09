import { useState } from "react";
import { FaWhatsapp, FaEnvelope } from "react-icons/fa";

const Contact = () => {
  const [active, setActive] = useState("email");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
  e.preventDefault();

  const subject = encodeURIComponent(
    "New Project Inquiry – Website Development"
  );

  const body = encodeURIComponent(
`Hi Yousaf,

Here are my project details:

Name: ${formData.name}
Email: ${formData.email}

Project Requirements:
${formData.message}

Looking forward to your response.

Best regards,
${formData.name}`
  );

  window.location.href = 
    `https://mail.google.com/mail/?view=cm&fs=1&to=ygwebagency@gmail.com&su=${subject}&body=${body}`;
};
  return (
    <section
      id="contact"
      className="relative py-32 bg-[#0B0F19] text-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            Let's Work Together
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Have an idea? A project? Or just want to connect?
            Choose your preferred way to reach me.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start">

          {/* ================= LEFT SIDE ================= */}
          <div className="space-y-10">

            {/* WhatsApp Card */}
            <div
              onClick={() => setActive("whatsapp")}
              className={`relative cursor-pointer group rounded-2xl p-[1px]
                ${
                  active === "whatsapp"
                    ? "bg-gradient-to-br from-green-400 to-emerald-500"
                    : "bg-gradient-to-br from-green-400/40 to-emerald-500/40"
                }`}
            >
              <div className="bg-[#111827]/90 backdrop-blur-xl
                              rounded-2xl p-6 border border-white/10">

                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 flex items-center justify-center
                                  rounded-full bg-gradient-to-r
                                  from-green-400 to-emerald-500
                                  text-2xl text-white">
                    <FaWhatsapp />
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold">
                      WhatsApp Chat
                    </h3>
                    <p className="text-gray-400 text-sm">
                      Quick response & instant communication
                    </p>
                  </div>
                </div>

                {active === "whatsapp" && (
                  <div className="pt-4 mt-4 border-t border-white/10 flex justify-between items-center">
                    <span className="text-gray-300">
                      +92 3296696080
                    </span>

                    <a
                      href="https://wa.me/923296696080"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-lg
                                 bg-green-500 hover:bg-green-600
                                 transition text-sm"
                    >
                      Open Chat
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Email Card */}
            <div
              onClick={() => setActive("email")}
              className={`relative cursor-pointer group rounded-2xl p-[1px]
                ${
                  active === "email"
                    ? "bg-gradient-to-br from-purple-500 to-blue-500"
                    : "bg-gradient-to-br from-purple-500/40 to-blue-500/40"
                }`}
            >
              <div className="bg-[#111827]/90 backdrop-blur-xl
                              rounded-2xl p-6 border border-white/10">

                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 flex items-center justify-center
                                  rounded-full bg-gradient-to-r
                                  from-purple-500 to-blue-500
                                  text-2xl text-white">
                    <FaEnvelope />
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold">
                      Email Me
                    </h3>
                    <p className="text-gray-400 text-sm">
                      For detailed discussions & proposals
                    </p>
                  </div>
                </div>

                {active === "email" && (
                  <div className="pt-4 mt-4 border-t border-white/10">
                    <span className="text-gray-300">
                      developer@gmail.com
                    </span>
                  </div>
                )}
              </div>
            </div>

          </div>

          {/* ================= RIGHT SIDE FORM ================= */}
          <div className="rounded-2xl p-[1px]
                          bg-gradient-to-br from-purple-500/40 via-blue-500/40 to-purple-500/40">

            <form
  onSubmit={(e) => {
    e.preventDefault();

    const form = e.target;

    const name = form.name.value;
    const email = form.email.value;
    const message = form.message.value;

    const subject = encodeURIComponent(
      "New Project Inquiry – Website Development"
    );

    const body = encodeURIComponent(
`Hi Yousaf,

Here are my project details:

Name: ${name}
Email: ${email}

Project Requirements:
${message}

Looking forward to your response.

Best regards,
${name}`
    );

    window.location.href =
      `https://mail.google.com/mail/?view=cm&fs=1&to=ygwebagency@gmail.com&su=${subject}&body=${body}`;
  }}
  className="bg-[#111827]/90 backdrop-blur-xl
             rounded-2xl p-10 border border-white/10 space-y-6"
>
              {/* Hidden Netlify field */}
              <input type="hidden" name="form-name" value="contact" />

              <input
                type="text"
                name="name"
                placeholder="Full Name"
                required
                className="w-full p-4 rounded-xl bg-white/5 border border-white/10
                           focus:outline-none focus:border-purple-500"
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                required
                className="w-full p-4 rounded-xl bg-white/5 border border-white/10
                           focus:outline-none focus:border-blue-500"
              />

              <textarea
                rows="5"
                name="message"
                placeholder="Tell me about your project..."
                required
                className="w-full p-4 rounded-xl bg-white/5 border border-white/10
                           focus:outline-none focus:border-purple-500"
              ></textarea>

              <button
                type="submit"
                className="w-full py-4 rounded-xl
                           bg-gradient-to-r from-purple-500 to-blue-500
                           hover:opacity-90 transition duration-300
                           text-lg font-medium shadow-lg"
              >
                Send Message
              </button>

              {success && (
                <p className="text-green-400 text-sm text-center mt-4">
                  ✅ Message sent successfully! We’ll contact you within 24 hours.
                </p>
              )}

            </form>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;