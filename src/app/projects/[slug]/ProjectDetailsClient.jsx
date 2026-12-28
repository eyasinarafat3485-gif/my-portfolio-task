"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FiArrowLeft,
  FiExternalLink,
  FiGithub,
  FiInfo,
  FiCode,
  FiAlertCircle,
  FiTrendingUp,
  FiImage,
} from "react-icons/fi";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

const ProjectDetailsClient = ({ project }) => {
  const [activeImage, setActiveImage] = useState(project.image);

  const liveUrl = project.link || project.liveLink;
  const githubUrl = project.githubLink || project.githubClient;
  const currentImage = activeImage || project.image;

  return (
    <section className="w-[92%] max-w-7xl mx-auto my-10 rounded-3xl p-6 md:p-10 bg-gradient-to-br from-pink-100 via-slate-100 dark:from-black dark:via-slate-800 transition-colors duration-500">
      <div className="max-w-5xl mx-auto">
        {/* Back Navigation */}
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-red-500 dark:hover:text-red-400 transition-colors mb-6 group"
        >
          <FiArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1" />
          Back to Projects
        </Link>

        {/* Header */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="mb-6"
        >
          <p className="text-xs sm:text-sm font-bold tracking-widest uppercase text-gray-800 dark:text-orange-500 mb-2">
            Project Details
          </p>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white leading-tight">
            {project.title}
          </h1>
          <p className="mt-3 text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-300 leading-relaxed max-w-3xl">
            {project.description}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3 mt-6">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white font-semibold py-2.5 px-5 rounded-xl text-sm transition-all duration-150 shadow-md"
              >
                <FiExternalLink /> Live Demo
              </a>
            )}
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-700 text-white font-semibold py-2.5 px-5 rounded-xl text-sm transition-all duration-150 border border-orange-600 shadow-md"
              >
                <FiGithub /> Client Repository
              </a>
            )}
          </div>
        </motion.div>

        {/* Main Image & Gallery */}
        {currentImage && (
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="bg-white dark:bg-black rounded-2xl p-4 sm:p-5 border border-gray-100 dark:border-white/10 shadow-sm mb-6"
          >
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block relative group overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800"
            >
              <motion.img
                key={currentImage}
                src={currentImage}
                alt={project.title}
                initial={{ opacity: 0.85 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.25 }}
                className="w-full h-56 sm:h-80 md:h-[420px] object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 text-white font-medium text-sm">
                <FiExternalLink size={18} /> Visit Live Project
              </div>
            </a>

            {project.gallery && project.gallery.length > 0 && (
              <div className="mt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
                  <FiImage className="text-orange-500" /> Project Screenshots
                </p>
                <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
                  {project.gallery.map((imgUrl, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveImage(imgUrl)}
                      className={`relative flex-shrink-0 w-20 h-14 sm:w-24 sm:h-16 rounded-lg overflow-hidden border-2 transition-all duration-200 cursor-pointer ${
                        currentImage === imgUrl
                          ? "border-orange-500 scale-105 shadow-md"
                          : "border-slate-200 dark:border-slate-700 opacity-70 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={imgUrl}
                        alt={`${project.title} screenshot ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}

        {/* Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Overview & Description */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeInUp}
            className="bg-white dark:bg-black rounded-2xl p-5 sm:p-6 border border-gray-100 dark:border-white/10 shadow-sm"
          >
            <h2 className="text-lg font-bold text-slate-800 dark:text-orange-500 border-b border-gray-100 dark:border-white/10 pb-2 mb-3 flex items-center gap-2">
              <FiInfo className="text-red-500" /> Description
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-gray-600 dark:text-gray-300">
              {project.description}
            </p>
          </motion.div>

          {/* Key Features (rendered only when present in project data) */}
          {Array.isArray(project.features) && project.features.length > 0 && (
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeInUp}
              className="bg-white dark:bg-black rounded-2xl p-5 sm:p-6 border border-gray-100 dark:border-white/10 shadow-sm md:col-span-2"
            >
              <h2 className="text-lg font-bold text-slate-800 dark:text-orange-500 border-b border-gray-100 dark:border-white/10 pb-2 mb-3 flex items-center gap-2">
                <FiInfo className="text-red-500" /> Key Features
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {project.features.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2.5 text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed"
                  >
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}

          {/* Tech Stack */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeInUp}
            className="bg-white dark:bg-black rounded-2xl p-5 sm:p-6 border border-gray-100 dark:border-white/10 shadow-sm"
          >
            <h2 className="text-lg font-bold text-slate-800 dark:text-orange-500 border-b border-gray-100 dark:border-white/10 pb-2 mb-3 flex items-center gap-2">
              <FiCode className="text-red-500" /> Main Technology Stack
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.techStack?.map((tech, index) => (
                <span
                  key={index}
                  className="bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20 text-xs sm:text-sm px-3 py-1.5 rounded-full font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Development Challenges */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeInUp}
            className="bg-white dark:bg-black rounded-2xl p-5 sm:p-6 border border-gray-100 dark:border-white/10 shadow-sm"
          >
            <h2 className="text-lg font-bold text-slate-800 dark:text-orange-500 border-b border-gray-100 dark:border-white/10 pb-2 mb-3 flex items-center gap-2">
              <FiAlertCircle className="text-red-500" /> Development Challenges
            </h2>
            {Array.isArray(project.challenges) ? (
              <ul className="space-y-2.5">
                {project.challenges.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2.5 text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed"
                  >
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-orange-500 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm sm:text-base leading-relaxed text-gray-600 dark:text-gray-300">
                {project.challenges}
              </p>
            )}
          </motion.div>

          {/* Future Improvements */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeInUp}
            className="bg-white dark:bg-black rounded-2xl p-5 sm:p-6 border border-gray-100 dark:border-white/10 shadow-sm"
          >
            <h2 className="text-lg font-bold text-slate-800 dark:text-orange-500 border-b border-gray-100 dark:border-white/10 pb-2 mb-3 flex items-center gap-2">
              <FiTrendingUp className="text-red-500" /> Future Improvements
            </h2>
            {Array.isArray(project.futurePlans) ? (
              <ul className="space-y-2.5">
                {project.futurePlans.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2.5 text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed"
                  >
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm sm:text-base leading-relaxed text-gray-600 dark:text-gray-300">
                {project.futurePlans}
              </p>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProjectDetailsClient;
