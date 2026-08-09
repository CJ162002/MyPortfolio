import { Code, Database, Cpu, BrainCircuit } from "lucide-react";
import { motion } from "framer-motion";

const skills = [
  { label: "Java & Spring Boot", value: 90 },
  { label: "Frontend (HTML/CSS/JS)", value: 85 },
  { label: "Data Science & ML", value: 80 },
  { label: "IoT & Embedded Systems", value: 75 },
];

const highlights = [
  { icon: Code, title: "Backend Development", desc: "Spring Boot, REST APIs, JPA, MVC" },
  { icon: Database, title: "Database Management", desc: "MySQL, CRUD, Optimization" },
  { icon: BrainCircuit, title: "AI & ML", desc: "Python, Scikit-learn, Predictive Models" },
  { icon: Cpu, title: "Embedded Systems", desc: "Arduino, IoT, Real-time Systems" },
];

const About = () => {
  return (
    <section id="about" className="py-24 md:py-32 bg-background text-foreground">
      <div className="max-w-6xl mx-auto px-6">

        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="text-sm uppercase text-primary mb-3 tracking-wider">
            About Me
          </p>

          <h2 className="text-3xl md:text-5xl font-bold leading-tight">
            Building Scalable & Intelligent Solutions
          </h2>
        </motion.div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">

          {/* LEFT: Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6 text-lg text-foreground/80 leading-relaxed"
          >
            <p>
              I am an Electronics and Telecommunication Engineering graduate,
              currently pursuing my M.Tech at <span className="text-primary font-medium">VJTI, Mumbai</span>.
              I specialize in <span className="text-primary font-medium">Backend Development</span> using Java and Spring Boot,
              with strong fundamentals in Data Structures, Databases, and System Design.
            </p>

            <p>
              I have built multiple real-world projects including scalable web applications,
              AI-based solutions, and IoT systems. My experience spans across internships in
              Data Science, Machine Learning, and Embedded Systems.
            </p>

            <p>
              I am a <span className="text-primary font-medium">GATE 2025 qualified</span> engineer,
              passionate about solving real-world problems and continuously improving my technical expertise.
            </p>
          </motion.div>

          {/* RIGHT: Skills */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {skills.map((skill, index) => (
              <div key={skill.label}>
                <div className="flex justify-between text-sm mb-2">
                  <span>{skill.label}</span>
                  <span>{skill.value}%</span>
                </div>

                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.value}%` }}
                    transition={{ duration: 1, delay: index * 0.2 }}
                    className="h-2 bg-primary rounded-full"
                  />
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Highlights */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {highlights.map(({ icon: Icon, title, desc }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="p-6 rounded-2xl bg-card border border-border shadow-md hover:shadow-xl transition duration-300 hover:-translate-y-2 bg-blue-200"
            >
              <Icon className="mx-auto mb-4 text-primary" size={28} />
              <h3 className="font-semibold text-lg mb-2 text-center">{title}</h3>
              <p className="text-sm text-foreground/70 text-center">{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;