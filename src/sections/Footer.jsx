import { Link } from "react-router-dom";
import {
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaDribbble,
  FaBehance,
  FaArrowUp,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="relative bg-[#0B0F19] text-white pt-20 pb-10 overflow-hidden">

      {/* Top Neon Line */}
      <div className="absolute top-0 left-0 w-full h-[3px] 
                      bg-gradient-to-r from-purple-500 via-blue-500 to-purple-500">
      </div>

      <div className="max-w-7xl mx-auto px-6">

        {/* Main Grid */}
        <div className="grid md:grid-cols-5 gap-12 mb-16">

          {/* Logo Section */}
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-xl font-bold">
                YA
              </div>
              <div>
                <h3 className="text-xl font-semibold">Yousaf Abbas</h3>
                <p className="text-gray-400 text-sm">
                  Full Stack Developer
                </p>
              </div>
            </div>
          </div>

          {/* Explore */}
          <div>
  <h4 className="font-semibold mb-4 text-gray-300">EXPLORE</h4>
  <ul className="space-y-3 text-gray-400 text-sm">

    <li>
      <a href="#home" className="hover:text-purple-400 transition">
        Home
      </a>
    </li>

    <li>
      <a href="#projects" className="hover:text-purple-400 transition">
        Projects
      </a>
    </li>

    <li>
      <a href="#about" className="hover:text-purple-400 transition">
        About
      </a>
    </li>

    <li>
      <a href="#services" className="hover:text-purple-400 transition">
        Services
      </a>
    </li>

    <li>
      <a href="#contact" className="hover:text-purple-400 transition">
        Contact
      </a>
    </li>

  </ul>
</div>

          {/* Works */}
          <div>
            <h4 className="font-semibold mb-4 text-gray-300">WORKS</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li className="hover:text-blue-400 cursor-pointer">
                CloneVoice AI
              </li>
              <li className="hover:text-blue-400 cursor-pointer">
                Aura & Attire
              </li>
              <li className="hover:text-blue-400 cursor-pointer">
                MediStore Platform
              </li>
              <li className="hover:text-blue-400 cursor-pointer">
                Waffle House Clone
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-semibold mb-4 text-gray-300">CONNECT</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              
              <a href="#contact" className="hover:text-purple-400 transition">
                  Contact Me
               </a>
              <li className="hover:text-purple-400 cursor-pointer">
                Resume
              </li>
              <li className="hover:text-purple-400 cursor-pointer">
                GitHub
              </li>
              <li className="hover:text-purple-400 cursor-pointer">
                LinkedIn
              </li>
            </ul>
          </div>

          {/* Resources + Social */}
          <div>
            <h4 className="font-semibold mb-4 text-gray-300">RESOURCES</h4>

            <ul className="space-y-3 text-gray-400 text-sm mb-6 flex flex-col">
              
              <Link to="/faqs">FAQs</Link>

              <Link to="/privacy-policy">Privacy Policy</Link>

              <Link to="/terms">Terms</Link>
            </ul>

            {/* Social Icons */}
            <div className="flex gap-4 text-xl">
              <FaGithub className="cursor-pointer hover:text-purple-400 transition" />
              <FaLinkedin className="cursor-pointer hover:text-blue-400 transition" />
              <FaBehance className="cursor-pointer hover:text-purple-400 transition" />
              <FaDribbble className="cursor-pointer hover:text-pink-400 transition" />
              <FaTwitter className="cursor-pointer hover:text-blue-400 transition" />
            </div>
          </div>

        </div>

        {/* Back to Top Button */}
        <div className="flex justify-end mb-12">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-3 px-6 py-3 rounded-xl
                       bg-gradient-to-r from-purple-500 to-blue-500
                       hover:opacity-90 transition duration-300 shadow-lg"
          >
            BACK TO TOP <FaArrowUp />
          </button>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-6 text-center text-gray-400 text-sm">
          © 2026 Yousaf Abbas. All Rights Reserved. |
          Designed with passion in Pakistan.
        </div>

      </div>
    </footer>
  );
};

export default Footer;