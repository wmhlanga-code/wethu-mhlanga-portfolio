"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const experiences = [
  {
    role: "Freelance Web Developer",
    company: "Divine Projects",
    period: "May 2025",
    location: "South Africa",
    description: [
      "Designed and developed a responsive business website using HTML, CSS, and JavaScript.",
      "Implemented a clean, modern UI to showcase catering services, menus, and brand identity.",
      "Optimised layout for mobile and desktop devices to ensure cross-platform compatibility.",
      "Structured contact and inquiry flows to capture and organize customer lead data for the business.",
      "Deployed and maintained the site under a custom domain (divineprojects.site).",
    ],
    tech: ["HTML", "CSS", "JavaScript"],
  },
  {
    role: "Freelance Web Developer",
    company: "Design Craft",
    period: "June 2025",
    location: "Remote",
    description: [
      "Created and deployed a responsive portfolio website to showcase professional design services.",
      "Developed clear, user-friendly navigation with sections for Home, Services, About, and Contact.",
      "Applied economic reasoning to structure service packages and pricing that communicated value and encouraged inquiries.",
      "Built and integrated a contact form connecting users directly to WhatsApp and email.",
      "Deployed on GitHub Pages under a custom project URL.",
    ],
    tech: ["HTML", "CSS", "JavaScript", "TypeScript"],
  },
  {
    role: "Freelance Web Developer",
    company: "Mpathy Clinic",
    period: "Dec 2024",
    location: "Remote",
    description: [
      "Built a responsive healthcare website to showcase clinic services, pricing, and contact details.",
      "Developed an admin dashboard for tracking and organizing appointment and patient interaction data.",
      "Implemented appointment management and service coordination to streamline clinical operations.",
      "Deployed the project on GitHub Pages for reliable public access.",
    ],
    tech: ["HTML", "CSS", "JavaScript"],
  },
];

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-24 px-6 bg-[#080b12]">
      <div className="max-w-4xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-6 h-px bg-[#3366ff]" />
            <span className="text-[#3366ff] text-xs font-medium uppercase tracking-[0.18em]">Experience</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Where I&apos;ve Worked
          </h2>
        </motion.div>

        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-[#1e2a3e] ml-[7px] hidden sm:block" />
          <div className="space-y-10">
            {experiences.map((exp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="sm:pl-10 relative"
              >
                <div className="hidden sm:block absolute left-0 top-1.5 w-[15px] h-[15px] rounded-full border-2 border-[#3366ff] bg-[#080b12]" />
                <div className="bg-[#0f1420] border border-[#1e2a3e] rounded-xl p-6 hover:border-[#3366ff]/40 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-3">
                    <div>
                      <h3 className="text-white font-semibold text-lg">{exp.role}</h3>
                      <p className="text-[#5c85ff] text-sm">{exp.company}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-[#5c6a7e] text-sm font-mono">{exp.period}</p>
                      <p className="text-[#5c6a7e] text-xs">{exp.location}</p>
                    </div>
                  </div>
                  <ul className="space-y-1.5 mb-4">
                    {exp.description.map((point, i) => (
                      <li key={i} className="text-[#8b95a8] text-sm flex gap-2">
                        <span className="text-[#3366ff] mt-0.5 shrink-0">▸</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((t) => (
                      <span key={t} className="text-xs px-2.5 py-1 rounded-md bg-[#161f30] text-[#8b95a8] border border-[#1e2a3e] font-mono">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
