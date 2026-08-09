import { GraduationCap, Award, School, BookOpen } from "lucide-react";
import { motion, useScroll, useSpring } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const education = [
  {
    degree: "M.Tech in Electronics & Telecommunication",
    institute: "VJTI, Mumbai",
    duration: "2025 – Present",
    score: 8.27,
    icon: GraduationCap,
  },
  {
    degree: "B.E in Electronics & Telecommunication",
    institute: "K.C. College of Engineering, Thane",
    duration: "2020 – 2024",
    score: 8.64,
    icon: BookOpen,
  },
  {
    degree: "HSC (Science)",
    institute: "S.V.J.C.T School, Chiplun",
    duration: "2019 – 2020",
    score: 67,
    icon: School,
  },
  {
    degree: "SSC",
    institute: "S.V.J.C.T School, Chiplun",
    duration: "2017 – 2018",
    score: 90.20, 
    icon: School,
  },
];

const Counter = ({ value, suffix = "" }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    const duration = 1000;
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start.toFixed(1));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <span className="text-primary font-semibold">
      {count}
      {suffix}
    </span>
  );
};

const Education = () => {
  const ref = useRef(null);

  // 🔥 Scroll Progress
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 20,
  });

  return (
    <section
      id="education"
      ref={ref}
      className="py-24 bg-background text-foreground relative bg-black"
    >
      <div className="max-w-5xl mx-auto px-6">

        {/* TITLE */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <p className="text-sm uppercase text-primary-foreground tracking-wider">
            Education
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-white">
            Academic Journey
          </h2>
        </motion.div>

        {/* 🎯 GATE BADGE */}
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          className="flex justify-center mb-16"
        >
          <div className="flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg">
            <Award size={20} />
            <span>GATE 2025 Qualified (AIR: 8050)</span>
          </div>
        </motion.div>

        {/* 🔥 TIMELINE WRAPPER */}
        <div className="relative">

          {/* Static Line */}
          <div className="absolute left-6 top-0 w-[2px] h-full bg-border"></div>

          {/* Animated Line */}
          <motion.div
            style={{ scaleY }}
            className="absolute left-6 top-0 w-[2px] h-full bg-gradient-to-b from-blue-500 to-purple-500 origin-top"
          />

          {/* ITEMS */}
          <div className="space-y-16">
            {education.map((edu, index) => {
              const Icon = edu.icon;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.2 }}
                  className="flex items-start gap-6"
                >
                  {/* ICON */}
                  <div className="w-12 h-12 flex items-center justify-center rounded-full bg-primary text-white z-10 shadow-lg">
                    <Icon size={20} />
                  </div>

                  {/* CARD */}
                  <div className="flex-1 bg-card border border-border rounded-xl p-6 shadow-md hover:shadow-xl transition hover:-translate-y-1 hover:bg-blue-200 bg-blue-100">
                    
                    <h3 className="text-lg font-semibold">
                      {edu.degree}
                    </h3>

                    <p className="text-sm text-foreground/70 mb-2">
                      {edu.institute}
                    </p>

                    <div className="flex justify-between text-sm">
                      <span className="text-foreground/60">
                        {edu.duration}
                      </span>

                      {edu.score && (
                        <Counter
                          value={edu.score}
                          suffix={edu.score < 10 ? " CGPA" : "%"}
                        />
                      )}
                    </div>

                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;