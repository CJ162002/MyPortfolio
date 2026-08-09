import { useState, useEffect } from "react";
import { Menu, X, Settings } from "lucide-react";
import { motion } from "framer-motion";
import logo from "../assets/logo1.png";
import resume from "../assets/Chinmay_Resume.pdf";

const navItems = ["About", "Education", "Projects", "Achievements", "Contact"];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [theme, setTheme] = useState("dark");
  const [activeSection, setActiveSection] = useState("hero");

  // Scroll effect
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = ["hero", ...navItems.map((i) => i.toLowerCase())];

      for (let sec of sections) {
        const el = document.getElementById(sec);
        if (el) {
          const top = el.offsetTop - 100;
          const bottom = top + el.offsetHeight;

          if (window.scrollY >= top && window.scrollY < bottom) {
            setActiveSection(sec);
          }
        }
      }
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Apply theme
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({
      behavior: "smooth",
    });
    setMobileOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/80 backdrop-blur-md shadow-lg bg-blue-800"
          : "bg-transparent"
      } text-foreground`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

        {/* LEFT */}
        <div
          onClick={() => scrollTo("hero")}
          className="flex items-center gap-3 cursor-pointer"
        >
          <img
            src={logo}
            alt="logo"
            className="w-10 h-10 rounded-full border border-border"
          />
          <span className="font-semibold text-lg text-white">
            Chinmay Jadhav
          </span>
        </div>

        {/* CENTER */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const id = item.toLowerCase();
            const isActive = activeSection === id;

            return (
              <button
                key={item}
                onClick={() => scrollTo(item)}
                className={`relative font-medium transition group ${
                  isActive
                    ? "text-white"
                    : "text-white/70 hover:white/90 hover:text-white"
                }`}
              >
                {item}

                {/* underline */}
                <span
                  className={`absolute left-0 bottom-0 h-[2px] bg-white transition-all ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                ></span>
              </button>
            );
          })}
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-4 relative">

          {/* Download Resume Button */}
        <a
          href={resume}
          target="_blank"
          className="px-4 py-2 border border-gray-500 hover:border-white transition rounded-xl text-gray-300 hover:text-white"
        >
          Resume
        </a>

          {/* 🔥 ROTATING SETTINGS ICON */}
          <motion.button
            animate={{ rotate: 360 }}
            transition={{
              repeat: Infinity,
              duration: 6,
              ease: "linear",
            }}
            onClick={() => setSettingsOpen(!settingsOpen)}
            className="text-white hover:text-primary"
          >
            <Settings size={24} />
          </motion.button>

          {/* DROPDOWN */}
          {settingsOpen && (
            <div className="absolute right-10 top-12 w-44 bg-card border border-border rounded-lg shadow-lg p-2">
              <button
                onClick={() => setTheme("dark")}
                className="w-full text-left px-4 py-2 hover:bg-muted rounded text-sm"
              >
                🌙 Dark Theme
              </button>

              <button
                onClick={() => setTheme("light")}
                className="w-full text-left px-4 py-2 hover:bg-muted rounded text-sm"
              >
                ☀️ Light Theme
              </button>
            </div>
          )}

          {/* MOBILE MENU */}
          <button
            className="md:hidden text-foreground text-gray-300 hover:text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {mobileOpen && (
        <div className="md:hidden px-6 pb-6 bg-black/40 backdrop-blur-md border-t border-border text-white">
          <div className="flex flex-col gap-4 mt-4">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item)}
                className="text-left text-foreground/70 text-gray-300 hover:text-white"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;