import { useState } from "react";
import { motion } from "motion/react";

function Navigation({ closeMenu }) {
  // Smooth scroll to section by ID
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      closeMenu(); // close mobile menu after click
    }
  };

  return (
    <ul className="nav-ul">
      <li className="nav-li cursor-pointer" onClick={() => scrollToSection("hero")}>Home</li>
      <li className="nav-li  cursor-pointer" onClick={() => scrollToSection("about")}>About</li>
      <li className="nav-li cursor-pointer" onClick={() => scrollToSection("project")}>work</li>
      <li className="nav-li cursor-pointer" onClick={() => scrollToSection("experiance")}>Experiance</li>

      <li className="nav-li cursor-pointer" onClick={() => scrollToSection("contact")}>Contact</li>
    </ul>
  );
}

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Function to close mobile menu
  const closeMenu = () => setIsOpen(false);

  return (
    <div className="fixed inset-x-0 z-20 w-full backdrop-blur-lg bg-primary/40">
      <div className="mx-auto c-space max-w-7xl">
        <div className="flex items-center justify-between py-2 sm:py-0">
          <a
            href="#hero"
            className="text-xl font-bold transition-colors text-neutral-400 hover:text-white"
            onClick={() => scrollToSection("hero")}
          >
            Mayur
          </a>

          {/* Mobile toggle button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex cursor-pointer text-neutral-400 hover:text-white focus:outline-none sm:hidden"
          >
            <img
              src={isOpen ? "assets/close.svg" : "assets/menu.svg"}
              className="w-6 h-6"
              alt="toggle"
            />
          </button>

          {/* Desktop Nav */}
          <nav className="hidden sm:flex">
            <Navigation closeMenu={closeMenu} />
          </nav>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <motion.div
          className="block overflow-hidden text-center sm:hidden"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          style={{ maxHeight: "100vh" }}
          transition={{ duration: 0.5 }}
        >
          <nav className="pb-5">
            <Navigation closeMenu={closeMenu} />
          </nav>
        </motion.div>
      )}
    </div>
  );

  // Helper function for clicking logo
  function scrollToSection(id) {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      closeMenu();
    }
  }
};

export default Navbar;
