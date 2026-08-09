import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";



const Navbar = () => {
  const [active, setActive] = useState("home");
  const location = useLocation();
  const scrollToSection = (sectionId) => {
  if (location.pathname !== "/") {
    window.location.href = `/#${sectionId}`;
  } else {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: "smooth" });
  }
};

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "projects", "about", "services", "contact"];
      const scrollY = window.scrollY + 120;

      sections.forEach((section) => {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;

          if (scrollY >= offsetTop && scrollY < offsetTop + offsetHeight) {
            setActive(section);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const linkClass = (section) =>
    `px-4 py-2 rounded-lg transition-all duration-300 ${
      active === section
        ? "text-white bg-white/10 backdrop-blur-md shadow-[0_0_15px_rgba(139,92,246,0.7)]"
        : "text-gray-300 hover:text-white"
    }`;

  return (
    <nav className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50 w-[90%] max-w-6xl">

      <div className="flex items-center justify-between px-8 py-4
                      rounded-2xl border border-white/10
                      bg-white/5 backdrop-blur-xl
                      shadow-[0_0_30px_rgba(139,92,246,0.25)]">

        {/* Logo */}
        <a
          href="#home"
          className="text-xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent"
        >
          YA | YOUSAF ABBAS
        </a>

        {/* Menu */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium">

          <button onClick={() => scrollToSection("home")}>Home</button>
          <button onClick={() => scrollToSection("about")}>About</button>
          <button onClick={() => scrollToSection("projects")}>Projects</button>
          <button onClick={() => scrollToSection("services")}>Services</button>
          <button onClick={() => scrollToSection("contact")}>Contact</button>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;