"use client";

import { motion } from "framer-motion";
import { ArrowDown, Mail } from "lucide-react";
import Image from "next/image";
import { GithubIcon, LinkedInIcon } from "@/components/icons";

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col items-center justify-center relative px-6 overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#3366ff]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[#1e2a3e]/40 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="flex flex-col md:flex-row items-center gap-12 max-w-5xl w-full relative z-10"
      >
        {/* Profile image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="shrink-0"
        >
          <div className="relative w-48 h-48 md:w-56 md:h-56">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#3366ff]/30 to-[#1e2a3e] blur-md scale-105" />
            <Image
              src="/profile.jpeg"
              alt="Wethu Mhlanga"
              fill
              className="rounded-full object-cover relative z-10 border-2 border-[#1e2a3e]"
              priority
            />
          </div>
        </motion.div>

        {/* Text content */}
        <div className="text-center md:text-left">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#1e2a3e] bg-[#0f1420] mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-[#8b95a8] tracking-wide">Available for opportunities</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="text-4xl md:text-6xl font-bold text-white leading-tight mb-4"
          >
            Wethu{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3366ff] to-[#5c85ff]">
              Mhlanga
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.7 }}
            className="text-lg md:text-xl text-[#8b95a8] mb-4 font-light tracking-wide"
          >
            Data Science &amp; Economics Student
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="w-12 h-px bg-[#3366ff] mb-4 mx-auto md:mx-0"
          />

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-[#8b95a8] text-sm md:text-base max-w-lg mb-8 leading-relaxed"
          >
            Data Science &amp; Economics student at Macalester College. I use
            statistical modeling and quantitative analysis to understand
            economic and social data, and I bring that same analytical
            thinking into the web applications and tools I build.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75 }}
            className="flex items-center gap-4 flex-wrap justify-center md:justify-start"
          >
            <a
              href="#projects"
              className="px-6 py-3 bg-[#3366ff] hover:bg-[#5c85ff] text-white rounded-lg font-medium transition-colors text-sm tracking-wide"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="px-6 py-3 border border-[#1e2a3e] hover:border-[#3366ff]/50 text-[#8b95a8] hover:text-white rounded-lg font-medium transition-colors text-sm tracking-wide"
            >
              Get In Touch
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="flex items-center gap-5 mt-8 justify-center md:justify-start"
          >
            {[
              { icon: GithubIcon, href: "https://github.com/wmhlanga-code", label: "GitHub" },
              { icon: LinkedInIcon, href: "https://linkedin.com/in/wethu-mhlanga-b47953275", label: "LinkedIn" },
              { icon: Mail, href: "mailto:wethu.mhlanga06@gmail.com", label: "Email" },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-[#5c6a7e] hover:text-[#5c85ff] transition-colors"
              >
                <Icon size={20} />
              </a>
            ))}
          </motion.div>
        </div>
      </motion.div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-10 text-[#5c6a7e] hover:text-[#8b95a8] transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <ArrowDown size={18} />
      </motion.a>
    </section>
  );
}
