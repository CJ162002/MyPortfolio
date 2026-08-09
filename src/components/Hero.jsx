import { ArrowDown } from "lucide-react";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import resume from "../assets/Chinmay_Resume.pdf";

const roles = [
  "Java Programmer",
  "Spring Boot Framework",
  "MySQL",
  "AI & ML Enthusiast",
];

const Hero = () => {
  const [displayText, setDisplayText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  const currentText = roles[roleIndex];

  useEffect(() => {
    let timeout;

    if (!deleting && charIndex <= currentText.length) {
      timeout = setTimeout(() => {
        setDisplayText(currentText.substring(0, charIndex));
        setCharIndex(charIndex + 1);
      }, 150);
    } else if (deleting && charIndex >= 0) {
      timeout = setTimeout(() => {
        setDisplayText(currentText.substring(0, charIndex));
        setCharIndex(charIndex - 1);
      }, 80);
    } else if (charIndex === currentText.length + 1) {
      setDeleting(true);
      timeout = setTimeout(() => { }, 1000);
    } else if (charIndex === -1) {
      setDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
      setCharIndex(0);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, deleting, currentText, roleIndex]);

  return (
    <section id="hero" className="min-h-screen flex flex-col justify-center items-center text-center px-6 bg-gradient-to-b from-black via-gray-900 to-black text-white relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute w-[500px] h-[500px] bg-blue-500/20 blur-[120px] rounded-full top-[-100px] left-[-100px]" />
      <div className="absolute w-[400px] h-[400px] bg-purple-500/20 blur-[120px] rounded-full bottom-[-100px] right-[-100px]" />

      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-4xl md:text-6xl font-extrabold leading-tight"
      >
        Hi, I'm{" "}
        <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          Chinmay Jadhav
        </span>
      </motion.h1>

      {/* Typing Role */}
      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-6 text-xl md:text-2xl text-gray-300"
      >
        <span className="text-purple-400 font-medium">
          {displayText}
          <span className="animate-pulse">|</span>
        </span>
      </motion.p>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-6 max-w-3xl text-gray-300 text-lg leading-relaxed"
      >
        M.Tech (VJTI) Electronics & Telecommunication student specializing in{" "}
        <span className="text-blue-400">Backend Development</span>.
        Experienced in building scalable applications using Java & Spring Boot,
        with hands-on exposure to Machine Learning, Data Science, and Embedded Systems.
        <span className="text-blue-400 font-medium"> GATE 2025 qualified</span>, driven to create impactful real-world solutions.
      </motion.p>

      {/* Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="mt-10 flex gap-4 flex-wrap justify-center"
      >
        <button
          onClick={() =>
            document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
          }
          className="px-8 py-3 bg-blue-500 hover:bg-blue-600 transition rounded-xl text-white font-medium shadow-lg hover:shadow-blue-500/30"
        >
          Explore My Projects
        </button>

        <a
          href={resume}
          target="_blank"
          className="px-8 py-3 border border-gray-500 hover:border-white transition rounded-xl text-gray-300 hover:text-white"
        >
          Download Resume
        </a>
      </motion.div>

      {/* Scroll Icon */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        onClick={() =>
          document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })
        }
        className="mt-16 animate-bounce text-gray-400 hover:text-white transition"
      >
        <ArrowDown size={32} />
      </motion.button>
    </section>
  );
};

export default Hero;