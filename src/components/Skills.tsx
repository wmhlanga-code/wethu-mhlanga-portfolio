"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const skillGroups = [
  {
    category: "Data Science",
    skills: ["Python", "R", "MySQL", "pandas", "NumPy", "scikit-learn", "Jupyter", "Data Analysis", "Statistical Modeling"],
  },
  {
    category: "Economics",
    skills: ["Econometrics", "Stata", "Quantitative Analysis", "Data Visualization", "Excel", "Tableau"],
  },
  {
    category: "Web Development",
    skills: ["TypeScript", "JavaScript", "Java", "HTML/CSS", "PHP", "Swift", "Flutter", "React", "Next.js", "Node.js", "Bootstrap", "Responsive Design", "REST APIs", "Admin Dashboards"],
  },
  {
    category: "Developer Tools",
    skills: ["Git", "GitHub", "Firebase", "MAMP & MAMP Pro", "GitHub Pages", "SHA Cryptography"],
  },
];

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-24 px-6 bg-[#080b12]">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-6 h-px bg-[#3366ff]" />
            <span className="text-[#3366ff] text-xs font-medium uppercase tracking-[0.18em]">Skills</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            What I Work With
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {skillGroups.map((group, groupIdx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: groupIdx * 0.1 }}
              className="bg-[#0f1420] border border-[#1e2a3e] rounded-xl p-6 hover:border-[#3366ff]/30 transition-colors"
            >
              <h3 className="text-white font-semibold mb-4 text-xs uppercase tracking-[0.15em] text-[#5c85ff]">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs px-2.5 py-1 rounded-md bg-[#161f30] text-[#8b95a8] border border-[#1e2a3e] font-mono"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
