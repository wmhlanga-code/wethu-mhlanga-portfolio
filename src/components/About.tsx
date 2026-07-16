"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, GraduationCap, Code2 } from "lucide-react";

const highlights = [
  {
    icon: GraduationCap,
    label: "Education",
    value: "Macalester College — B.A. Data Science & Economics (GPA 3.8)",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "St. Paul, MN",
  },
  {
    icon: Code2,
    label: "Focus",
    value: "Data Science, Economics & Building AI Agents",
  },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 px-6 bg-[#0b0f18]">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-6 h-px bg-[#3366ff]" />
            <span className="text-[#3366ff] text-xs font-medium uppercase tracking-[0.18em]">About</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Who I Am
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-5 text-[#8b95a8] leading-relaxed text-[15px]"
          >
            <p>
  I&apos;m a UWC alum who attended UWCSEA Dover in Singapore, and I&apos;m
  currently studying Data Science &amp; Economics at Macalester College. I
  thrive at the intersection of analytical thinking and collaborative
  problem-solving, using data to uncover insights and build impactful
  solutions.
</p>
<p>
  My economics coursework gives me a rigorous quantitative lens for analyzing
  markets, incentives, and behavior, while my data science training sharpens
  how I clean, model, and communicate data. I like taking that thinking beyond
  the classroom — I&apos;ve applied it to build and deploy real-world digital
  products for clients — from healthcare clinics to catering businesses —
  handling everything from data architecture to final deployment under custom
  domains.
</p>
<p>
  Outside of analytics and academics, I love playing board games, staying
  active, and I&apos;m a proud member of the Macalester College rugby club
  team.
</p>

          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="divide-y divide-[#1e2a3e] border border-[#1e2a3e] rounded-xl overflow-hidden"
          >
            {highlights.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="flex items-center gap-4 px-5 py-4 bg-[#0f1420] hover:bg-[#131b2e] transition-colors"
              >
                <div className="p-2 rounded-lg bg-[#3366ff]/10 shrink-0">
                  <Icon size={16} className="text-[#5c85ff]" />
                </div>
                <div>
                  <p className="text-[10px] text-[#5c6a7e] uppercase tracking-[0.15em] mb-0.5">
                    {label}
                  </p>
                  <p className="text-white text-sm font-medium">{value}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
