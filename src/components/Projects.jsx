import { motion } from "framer-motion";

const projects = [
  {
    title: "Smart Contact Manager",
    desc: "A full-stack web application with authentication and CRUD operations for managing contacts securely.",
    tech: ["Spring Boot", "Thymeleaf", "MySQL", "Spring Security"],
  },
  {
    title: "User Management System",
    desc: "Role-based authentication system with JWT security and REST APIs for scalable backend architecture.",
    tech: ["Spring Boot", "JWT", "Hibernate", "MySQL"],
  },
  {
    title: "AI Mental Fitness Tracker",
    desc: "Machine learning model to predict mental wellness using real-world datasets and classification techniques.",
    tech: ["Python", "Scikit-learn", "Pandas"],
  },
  {
    title: "Kisan Veggie Basket App",
    desc: "Mobile platform enabling farmers to sell produce directly to consumers, improving supply chain efficiency.",
    tech: ["Android", "Firebase", "Java"],
  },
  {
    title: "Power Line Communication",
    desc: "Innovative system for transmitting data through electrical power lines for efficient communication.",
    tech: ["Embedded Systems", "C", "Hardware"],
  },
  {
    title: "Home Automation System",
    desc: "IoT-based system to control home appliances remotely using mobile applications.",
    tech: ["Arduino", "IoT", "NodeMCU"],
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-background text-foreground relative overflow-hidden scroll-mt-24 min-h-screen-100">
      
      {/* 🔥 Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute w-[400px] h-[400px] bg-blue-500/20 blur-[120px] top-0 left-0"></div>
        <div className="absolute w-[400px] h-[400px] bg-purple-500/20 blur-[120px] bottom-0 right-0"></div>
      </div>

      <div className="max-w-6xl mx-auto px-6">

        {/* TITLE */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <p className="text-sm uppercase text-primary tracking-wider">
            Projects
          </p>
          <h2 className="text-3xl md:text-5xl font-bold">
            Things I've Built
          </h2>
        </motion.div>

        {/* PROJECT GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              className="group relative bg-card border border-border rounded-2xl p-6 shadow-md hover:shadow-xl transition duration-300 hover:-translate-y-2"
            >
              
              {/* Glow Effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition"></div>

              {/* Content */}
              <div className="relative z-10">
                
                {/* Title */}
                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-foreground/70 mb-4 leading-relaxed">
                  {project.desc}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="text-xs px-2 py-1 bg-muted rounded-md text-foreground/70"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;