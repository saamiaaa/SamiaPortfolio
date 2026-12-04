"use client";

import { motion } from "framer-motion";
import {
  ExternalLink,
  GitBranch,
  Globe,
  Gamepad2,
  Palette,
  ArrowLeft,
} from "lucide-react";

export default function ProjectWindow({ project, onClose }) {
  if (!project) return null;

  const hasLiveDemo = project.vercel || (project.live && project.live !== "#");
  const liveUrl = project.vercel || project.live;

  return (
    <motion.div
      key={project.id}
      initial={{ opacity: 0, scale: 0.94, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94, y: 16 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className="w-full max-w-2xl mx-auto rounded-[28px] bg-[#fffaf6]/90 backdrop-blur-2xl border border-[#b98681]/40 shadow-[0_24px_60px_rgba(44,40,39,0.16)] overflow-hidden"
    >
      {/* macOS Window Header */}
      <div className="h-10 px-4 flex items-center justify-between bg-[#f8f3ee]/95 border-b border-[#b98681]/25">
        <div className="flex items-center gap-2">
          <button
            onClick={onClose}
            className="w-3 h-3 rounded-full bg-[#ff5f57] border border-black/10 hover:brightness-90 cursor-pointer"
            title="Close Window"
          />
          <span className="w-3 h-3 rounded-full bg-[#febc2e] border border-black/10" />
          <span className="w-3 h-3 rounded-full bg-[#28c840] border border-black/10" />
        </div>

        <span className="text-xs font-bold text-[#2c2827]">
          {project.title}.app
        </span>

        <button
          onClick={onClose}
          className="flex items-center gap-1 text-[11px] font-semibold text-[#5c514e] hover:text-[#2c2827] cursor-pointer"
        >
          <ArrowLeft className="w-3 h-3" /> Desktop
        </button>
      </div>

      {/* App Body */}
      <div className="p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
          <img
            src={project.icon}
            alt={project.title}
            className="w-24 h-24 rounded-[22.5%] object-cover border-2 border-white shadow-lg shrink-0"
          />
          <div className="space-y-1.5">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#2c2827]">
              {project.title}
            </h2>
            <p className="text-sm font-semibold text-[#c88a84]">
              {project.tagline}
            </p>
            <div className="flex flex-wrap justify-center sm:justify-start gap-1.5 pt-2">
              {project.tech.map((item) => (
                <span
                  key={item}
                  className="px-2.5 py-0.5 rounded-full bg-[#f4d6d9]/70 border border-[#b98681]/30 text-[11.5px] font-semibold text-[#2c2827]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Overview Box */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#f8f3ee] border border-[#b98681]/25">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#5c514e] mb-2">
            About This Project
          </h3>
          <p className="text-sm text-[#2c2827] leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Action Links */}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          {hasLiveDemo && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2c2827] text-white text-xs font-semibold hover:opacity-90 transition shadow-xs"
            >
              <Globe className="w-4 h-4" /> Live Demo
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#fffaf6] border border-[#b98681]/45 text-[#2c2827] text-xs font-semibold hover:bg-[#f4d6d9]/50 transition"
            >
              <GitBranch className="w-4 h-4" /> Source Code
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}

          {project.behance && (
            <a
              href={project.behance}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#c88a84] text-white text-xs font-semibold hover:opacity-90 transition shadow-xs"
            >
              <Palette className="w-4 h-4" /> Behance Case Study
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}

          {project.itch && (
            <a
              href={project.itch}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#c88a84] text-white text-xs font-semibold hover:opacity-90 transition shadow-xs"
            >
              <Gamepad2 className="w-4 h-4" /> Play on itch.io
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}