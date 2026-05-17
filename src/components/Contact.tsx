"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, Send } from "lucide-react";
import { GithubIcon, LinkedInIcon } from "@/components/icons";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const mailto = `mailto:wethu.mhlanga06@gmail.com?subject=Portfolio contact from ${encodeURIComponent(form.name)}&body=${encodeURIComponent(form.message + "\n\nFrom: " + form.email)}`;
    window.location.href = mailto;
    setSent(true);
  }

  return (
    <section id="contact" className="py-24 px-6 bg-[#080b12]">
      <div className="max-w-4xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-6 h-px bg-[#3366ff]" />
            <span className="text-[#3366ff] text-xs font-medium uppercase tracking-[0.18em]">Contact</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Get In Touch
          </h2>
          <p className="text-[#8b95a8] text-sm max-w-lg">
            Have a project in mind, a question, or just want to say hello? My inbox is always open.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="divide-y divide-[#1e2a3e] border border-[#1e2a3e] rounded-xl overflow-hidden"
          >
            {[
              { icon: Mail, label: "Email", value: "wethu.mhlanga06@gmail.com", href: "mailto:wethu.mhlanga06@gmail.com" },
              { icon: GithubIcon, label: "GitHub", value: "github.com/wmhlanga-code", href: "https://github.com/wmhlanga-code" },
              { icon: LinkedInIcon, label: "LinkedIn", value: "linkedin.com/in/wethu-mhlanga-b47953275", href: "https://linkedin.com/in/wethu-mhlanga-b47953275" },
            ].map(({ icon: Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 px-5 py-4 bg-[#0f1420] hover:bg-[#131b2e] transition-colors group"
              >
                <div className="p-2 rounded-lg bg-[#3366ff]/10 shrink-0">
                  <Icon size={16} className="text-[#5c85ff]" />
                </div>
                <div>
                  <p className="text-[10px] text-[#5c6a7e] uppercase tracking-[0.15em] mb-0.5">{label}</p>
                  <p className="text-[#8b95a8] text-sm group-hover:text-white transition-colors">{value}</p>
                </div>
              </a>
            ))}
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <div>
              <label className="block text-[10px] text-[#5c6a7e] uppercase tracking-[0.15em] mb-2" htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                className="w-full bg-[#0f1420] border border-[#1e2a3e] rounded-lg px-4 py-3 text-white placeholder-[#3a4a60] text-sm focus:outline-none focus:border-[#3366ff]/60 transition-colors"
              />
            </div>
            <div>
              <label className="block text-[10px] text-[#5c6a7e] uppercase tracking-[0.15em] mb-2" htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="your@email.com"
                className="w-full bg-[#0f1420] border border-[#1e2a3e] rounded-lg px-4 py-3 text-white placeholder-[#3a4a60] text-sm focus:outline-none focus:border-[#3366ff]/60 transition-colors"
              />
            </div>
            <div>
              <label className="block text-[10px] text-[#5c6a7e] uppercase tracking-[0.15em] mb-2" htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder="What's on your mind?"
                className="w-full bg-[#0f1420] border border-[#1e2a3e] rounded-lg px-4 py-3 text-white placeholder-[#3a4a60] text-sm focus:outline-none focus:border-[#3366ff]/60 transition-colors resize-none"
              />
            </div>
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-[#3366ff] hover:bg-[#5c85ff] text-white rounded-lg font-medium transition-colors text-sm tracking-wide"
            >
              {sent ? "Opening email client…" : (<><Send size={14} /> Send Message</>)}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
