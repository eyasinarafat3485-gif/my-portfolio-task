"use client";

import React from "react";
import { motion } from "framer-motion";
import { Lightbulb, Database, Layers, Sparkles } from "lucide-react";

const mindsetAreas = [
  {
    number: "01",
    title: "Problem Solving",
    icon: Lightbulb,
    description:
      "Before I open a file, I slow down and break the problem into smaller pieces. I'd rather understand why a bug happens or what a user actually needs than patch symptoms and hope it holds up later.",
    highlights: ["Root-cause debugging", "Trade-off thinking", "Edge-case checks"],
  },
  {
    number: "02",
    title: "Backend & Database Thinking",
    icon: Database,
    description:
      "Moving past frontend-only work taught me that good software starts with solid data. I think about API contracts, validation, authentication, and choosing MongoDB or PostgreSQL based on how the data really relates.",
    highlights: ["REST API design", "Schema modeling", "SQL & NoSQL balance"],
  },
  {
    number: "03",
    title: "Clean Architecture & Code Quality",
    icon: Layers,
    description:
      "I write code expecting someone else — or me six months later — to read it under pressure. Clear naming, reusable components & separated logic make features easier to ship without breaking existing ones.",
    highlights: ["Modular structure", "Readable logic", "Maintainable UI"],
  },
  {
    number: "04",
    title: "AI-Driven Development",
    icon: Sparkles,
    description:
      "I use AI tools to speed up exploration, catch blind spots, and draft boilerplate faster — not to replace my own judgment. Every suggestion still gets read, tested, and reshaped to fit the real project.",
    highlights: ["Faster iteration", "Human-verified code", "Practical workflows"],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

const EngineeringMindset = () => {
  return (
    <section
      id="engineering-mindset"
      className="w-[92%] max-w-7xl mx-auto my-10 rounded-3xl p-6 bg-gradient-to-br from-pink-100 via-slate-100 dark:from-black dark:via-slate-800 transition-colors duration-500 overflow-hidden"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="mb-8"
      >
        <p className="text-[15px] font-bold tracking-widest uppercase text-gray-800 dark:text-orange-500">
          How I Build
        </p>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mt-2">
          Engineering <span className="text-red-500">Mindset</span>
        </h2>
        <p className="text-gray-600 dark:text-white/65 mt-3 max-w-2xl text-sm sm:text-base md:text-lg leading-relaxed">
          Tools and frameworks change fast, so I focus on the habits that actually
          hold up across projects — thinking clearly, modeling data carefully, and
          keeping code simple enough to trust.
        </p>
      </motion.div>

      {/* 4 Mindset Cards */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5"
      >
        {mindsetAreas.map((area) => {
          const Icon = area.icon;
          return (
            <motion.article
              key={area.number}
              variants={cardVariants}
              whileHover={{ y: -4 }}
              className="group relative bg-white dark:bg-black rounded-2xl border border-gray-100 dark:border-white/10 hover:border-red-500 dark:hover:border-red-500 p-4 sm:p-5 md:p-6 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col justify-between"
            >
              {/* Subtle Top Hover Accent Bar */}
              <span className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500 via-orange-500 to-red-500 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />

              {/* Watermark Step Number */}
              <span className="absolute top-3 right-4 text-2xl sm:text-3xl md:text-4xl font-black text-gray-100 dark:text-white/5 group-hover:text-red-500/15 transition-colors duration-300 select-none pointer-events-none">
                {area.number}
              </span>

              <div>
                {/* Icon */}
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-red-500/10 text-red-500 dark:text-orange-500 flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-red-500 group-hover:text-white transition-all duration-300">
                  <Icon className="w-5 h-5" />
                </div>

                {/* Title */}
                <h3 className="text-base sm:text-lg md:text-xl font-bold text-slate-900 dark:text-white group-hover:text-red-500 dark:group-hover:text-orange-500 transition-colors mb-2 pr-8 leading-snug">
                  {area.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm md:text-[15px] leading-relaxed mb-4">
                  {area.description}
                </p>
              </div>

              {/* Highlights */}
              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-gray-100 dark:border-white/10">
                {area.highlights.map((item) => (
                  <span
                    key={item}
                    className="text-[11px] sm:text-xs font-medium px-2.5 py-0.5 sm:py-1 rounded-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.article>
          );
        })}
      </motion.div>
    </section>
  );
};

export default EngineeringMindset;
