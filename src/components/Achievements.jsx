import { motion } from "framer-motion";
import { useState } from "react";
import { Award, Trophy, Medal, X } from "lucide-react";

import gateImg from "../assets/gate.png";
import rank1Img from "../assets/Rank_FY.jpeg";
import rank2Img from "../assets/Rank_TY.jpeg";

const achievements = [
  {
    title: "GATE 2025 Qualified",
    desc: "Qualified GATE 2025 in Electronics and Communication Engineering (AIR: 8050).",
    icon: Award,
    image: gateImg,
  },
  {
    title: "2nd Rank - Final Year",
    desc: "Secured 2nd rank in BE EXTC (Final Year) A.Y. 2023-2024.",
    icon: Trophy,
    image: rank1Img,
  },
  {
    title: "2nd Rank - Third Year",
    desc: "Secured 2nd rank in BE EXTC (Third Year) A.Y. 2022-2023.",
    icon: Medal,
    image: rank2Img,
  },
];

const Achievements = () => {
  const [selected, setSelected] = useState(null);

  return (
    <section id="achievements" className="py-24 bg-background text-foreground relative overflow-hidden bg-black scroll-mt-24">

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
          <p className="text-sm uppercase text-white tracking-wider">
            Achievements
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-blue-200">
            Milestones & Recognition
          </h2>
        </motion.div>

        {/* GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {achievements.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={index}
                whileHover={{ rotateX: 5, rotateY: -5 }}
                transition={{ type: "spring", stiffness: 200 }}
                onClick={() => setSelected(item)}
                className="group relative cursor-pointer bg-card border border-border rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition duration-300"
              >
                {/* IMAGE */}
                <div className="h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                  />
                </div>

                {/* CONTENT */}
                <div className="p-6">
                  <div className="w-10 h-10 flex items-center justify-center rounded-full bg-primary text-white mb-4">
                    <Icon size={18} />
                  </div>

                  <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition">
                    {item.title}
                  </h3>

                  <p className="text-sm text-foreground/70">
                    {item.desc}
                  </p>
                </div>

                {/* Glow */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition"></div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* 🔥 MODAL VIEW */}
      {selected && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/80 backdrop-blur-lg flex items-center justify-center z-50"
          onClick={() => setSelected(null)}
        >
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            className="relative max-w-3xl w-full p-4"
          >
            {/* Close */}
            <button
              className="absolute top-2 right-2 text-white"
              onClick={() => setSelected(null)}
            >
              <X />
            </button>

            {/* Image */}
            <img
              src={selected.image}
              alt={selected.title}
              className="w-full rounded-xl shadow-2xl"
            />

            {/* Title */}
            <h3 className="text-white text-xl mt-4">
              {selected.title}
            </h3>

            <p className="text-gray-300 mt-2">
              {selected.desc}
            </p>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
};

export default Achievements;