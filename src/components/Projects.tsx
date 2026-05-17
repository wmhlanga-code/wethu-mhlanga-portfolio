"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/icons";

const projects = [
  {
    title: "USIZO — Career Services Platform",
    description:
      "A career services platform offering CV consultation, cover letter writing, and interview preparation. Built with Next.js and features animated reveals, ATS-optimised CV review, role-specific cover letters, and one-on-one interview coaching.",
    tags: ["Next.js", "JavaScript", "Tailwind CSS"],
    github: "https://github.com/WethuMhlanga/craft",
    live: "https://usizo.vercel.app/",
  },
  {
    title: "Super Moms",
    description:
      "A community website for mothers providing resources, support, and connections throughout the motherhood journey. Features a hero slideshow, mission and values sections, mother stories, founder profiles, and a donation flow.",
    tags: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/WethuMhlanga/Super-Moms",
    live: "https://wethumhlanga.github.io/Super-Moms/",
  },
  {
    title: "Divine Projects Website",
    description:
      "A responsive business website for a catering company. Features a modern UI showcasing services, menus, and brand identity — optimised for mobile and desktop with integrated contact and inquiry sections.",
    tags: ["HTML", "CSS", "JavaScript"],
    github: null,
    live: "https://divineprojects.site",
  },
  {
    title: "Design Craft Website",
    description:
      "A responsive portfolio site for a design services business (poster design, CV writing, web development). Includes service packages, pricing, and a contact form connecting users to WhatsApp and email.",
    tags: ["HTML", "CSS", "JavaScript", "TypeScript"],
    github: "https://github.com/WethuMhlanga/Design-Craft",
    live: "https://wethumhlanga.github.io/Design-Craft/",
  },
  {
    title: "SHA-1 Password Cracking Game",
    description:
      "A Python-based SHA-1 hash cracking tool using dictionary attack methodology. Uses Python's hashlib to generate and compare digests, processes large password lists from external files, and handles edge cases robustly.",
    tags: ["Python", "Cryptography", "hashlib"],
    github: null,
    live: null,
  },
  {
    title: "SkillUp — Local Services Marketplace",
    description:
      "A location-based mobile marketplace connecting service seekers with skilled professionals across South Africa. Browse nearby providers on a live map, filter by category and rating, book instantly, and chat in-app. Providers toggle availability, manage bookings, and get AI-powered pricing guidance.",
    tags: ["React Native", "Expo", "TypeScript", "Supabase", "NativeWind", "Groq AI"],
    github: "https://github.com/wmhlanga-code/Skill-Up-App",
    live: "https://wmhlanga-code.github.io/Skill-Up-App/",
    status: "in-progress" as const,
  },
];

function ProjectCard({
  project,
  idx,
  inView,
}: {
  project: (typeof projects)[0];
  idx: number;
  inView: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: idx * 0.08 }}
      className="group bg-[#0f1420] border border-[#1e2a3e] rounded-xl p-6 flex flex-col hover:border-[#3366ff]/40 hover:bg-[#111928] transition-all duration-300"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0 pr-3">
          <h3 className="text-white font-semibold text-base leading-snug group-hover:text-[#5c85ff] transition-colors">
            {project.title}
          </h3>
          {project.status === "in-progress" && (
            <span className="inline-flex items-center gap-1.5 mt-2 text-[11px] font-medium px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              In Progress
            </span>
          )}
        </div>
        <div className="flex gap-3 text-[#5c6a7e] shrink-0">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="hover:text-white transition-colors"
            >
              <GithubIcon size={16} />
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Live site"
              className="hover:text-white transition-colors"
            >
              <ExternalLink size={16} />
            </a>
          )}
        </div>
      </div>
      <p className="text-[#8b95a8] text-sm leading-relaxed flex-1 mb-4">
        {project.description}
      </p>
      <div className="flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="text-[11px] px-2 py-0.5 rounded-md bg-[#161f30] text-[#8b95a8] border border-[#1e2a3e] font-mono"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-24 px-6 bg-[#0b0f18]">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-6 h-px bg-[#3366ff]" />
            <span className="text-[#3366ff] text-xs font-medium uppercase tracking-[0.18em]">Projects</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Selected Work
          </h2>
          <p className="text-[#8b95a8] text-sm max-w-xl">
            A selection of real-world projects I&apos;ve designed, built, and shipped.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {projects.map((project, idx) => (
            <ProjectCard
              key={project.title}
              project={project}
              idx={idx}
              inView={inView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
