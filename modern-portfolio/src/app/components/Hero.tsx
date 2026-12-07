"use client";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import React from "react";
import { TypeAnimation } from "react-type-animation";
import { FaArrowRight, FaFilePdf, FaMapMarkerAlt } from "react-icons/fa";
import SocialLinks from "./SocialLinks";

const container: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.12 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const stats = [
  { value: "PSM I", label: "Certified Scrum Master" },
  { value: "18", label: "Certificates & courses" },
  { value: "3rd", label: "Year of CS studies" },
  { value: "4", label: "Tech internships" },
];

export default function Hero({ onContactClick }: { onContactClick: () => void }) {
  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full items-center justify-center pt-28 pb-16"
    >
      <motion.div
        className="grid w-full items-center gap-10 md:grid-cols-[1.1fr_0.9fr] md:gap-14"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* Left — copy */}
        <div className="order-2 text-center md:order-1 md:text-left">
          <motion.div
            variants={item}
            className="mb-5 inline-flex items-center gap-2 rounded-full glass-soft px-4 py-1.5 text-sm font-medium text-slate-600 dark:text-slate-300"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_2px_rgba(16,185,129,0.5)]" />
            Open to new opportunities
          </motion.div>

          <motion.h1
            variants={item}
            className="text-4xl font-semibold leading-[1.05] tracking-tight text-slate-900 dark:text-slate-100 sm:text-5xl lg:text-6xl"
          >
            Mateusz
            <br />
            <span className="accent-gradient-text">Janecki</span>
          </motion.h1>

          <motion.div
            variants={item}
            className="mt-4 flex min-h-[32px] justify-center text-lg font-medium text-slate-500 dark:text-slate-400 md:justify-start md:text-xl"
          >
            <TypeAnimation
              sequence={[
                "Computer Science Student",
                2000,
                "Test Automation Intern",
                2000,
                "Full-stack Developer",
                2000,
                "Python · Django · React",
                2000,
                "QA & Test Automation",
                2000,
                "DevOps & CI/CD",
                2000,
                "Certified Scrum Master",
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="font-semibold text-slate-700 dark:text-slate-200"
            />
          </motion.div>

          <motion.p
            variants={item}
            className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300 md:mx-0"
          >
            Computer Science student at Cracow University of Technology with
            hands-on experience across software development, QA and DevOps —
            currently a test automation intern at Accenture, previously a
            full-stack developer intern at Unit-Unicorn (Python / Django REST
            Framework, React, PostgreSQL).
          </motion.p>

          <motion.div
            variants={item}
            className="mt-6 flex items-center justify-center gap-2 text-sm text-slate-500 dark:text-slate-400 md:justify-start"
          >
            <FaMapMarkerAlt className="text-accent" /> Kraków (Cracow), Poland
          </motion.div>

          <motion.div
            variants={item}
            className="mt-8 flex flex-wrap items-center justify-center gap-3 md:justify-start"
          >
            <button
              onClick={onContactClick}
              className="group inline-flex items-center gap-2 rounded-full accent-gradient-bg px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-transform hover:scale-[1.03]"
            >
              Get in touch
              <FaArrowRight className="transition-transform group-hover:translate-x-0.5" />
            </button>
            <a
              href="/Mateusz_Janecki_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 text-sm font-semibold text-slate-700 dark:text-slate-200 transition-transform hover:scale-[1.03]"
            >
              <FaFilePdf className="text-accent" /> Download CV
            </a>
          </motion.div>

          <motion.div variants={item} className="mt-8 flex justify-center md:justify-start">
            <SocialLinks size="2xl" />
          </motion.div>

          <motion.div
            variants={item}
            className="mx-auto mt-10 grid max-w-lg grid-cols-2 gap-3 sm:grid-cols-4 md:mx-0"
          >
            {stats.map((s) => (
              <div
                key={s.label}
                className="glass-soft rounded-2xl px-4 py-3 text-center md:text-left"
              >
                <div className="accent-gradient-text text-2xl font-bold leading-none">
                  {s.value}
                </div>
                <div className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                  {s.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right — portrait in a liquid-glass frame */}
        <motion.div
          variants={item}
          className="order-1 flex justify-center md:order-2"
        >
          <div className="relative">
            {/* rotating soft ring */}
            <div className="absolute -inset-6 -z-10 animate-ring rounded-[2.5rem] bg-[conic-gradient(from_0deg,#c7d2fe,#bae6fd,#fbcfe8,#ddd6fe,#c7d2fe)] opacity-60 blur-2xl" />
            <div className="glass glass-sheen rounded-[2rem] p-3">
              <div className="overflow-hidden rounded-[1.5rem]">
                <Image
                  src="/profile-2026-12b.jpg"
                  alt="Mateusz Janecki"
                  width={520}
                  height={640}
                  priority
                  className="h-[360px] w-[300px] object-cover object-top sm:h-[440px] sm:w-[360px]"
                />
              </div>
            </div>
            {/* floating glass chip */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="absolute -bottom-5 -left-5 rounded-2xl glass px-4 py-3 text-left"
            >
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Certified</div>
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Scrum Master (PSM I)
              </div>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
