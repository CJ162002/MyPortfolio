import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { FaPhone, FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

const Contact = () => {
  return (
    <section
      id="contact"
      className="min-h-screen py-24 bg-background text-foreground relative overflow-hidden flex items-center scroll-mt-24"
    >
      {/* 🔥 Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute w-[400px] h-[400px] bg-blue-500/20 blur-[120px] top-0 left-0"></div>
        <div className="absolute w-[400px] h-[400px] bg-purple-500/20 blur-[120px] bottom-0 right-0"></div>
      </div>

      <div className="max-w-5xl mx-auto px-6 w-full">

        {/* TITLE */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <p className="text-sm uppercase text-primary tracking-wider">
            Contact
          </p>
          <h2 className="text-3xl md:text-5xl font-bold">
            Let’s Work Together
          </h2>
          <p className="text-foreground/70 mt-4">
            Have a project or opportunity? Feel free to reach out.
          </p>
        </motion.div>

        <div className="items-center">
          {/* Phone number */}
          <div className="flex items-center gap-4 p-4 m-3 bg-card border border-border rounded-xl hover:shadow-lg transition">
            <FaPhone className="text-primary" />
            <span>+91 9326385883</span>
          </div>

          {/* Email */}
          <div className="flex items-center gap-4 p-4 m-3 bg-card border border-border rounded-xl hover:shadow-lg transition">
            <FaEnvelope className="text-primary" />
            <span>jadhavchinmay69@gmail.com</span>
          </div>

          {/* GitHub */}
          <a
            href="https://github.com/CJ162002"
            target="_blank"
            className="flex items-center gap-4 p-4 m-3 bg-card border border-border rounded-xl hover:shadow-lg transition hover:text-primary"
          >
            <FaGithub className="text-primary" />
            GitHub Profile
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/chinmay-jadhav-b539ba26b/"
            target="_blank"
            className="flex items-center gap-4 p-4 m-3 bg-card border border-border rounded-xl hover:shadow-lg transition hover:text-primary"
          >
            <FaLinkedin className="text-primary" />
            LinkedIn Profile
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;