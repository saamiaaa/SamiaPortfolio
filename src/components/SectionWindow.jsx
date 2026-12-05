"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  Bot,
  Gamepad2,
  Palette,
  Feather,
  Briefcase,
  Code2,
  MapPin,
  Download,
  FileText,
} from "lucide-react";
import { CONTACT_INFO } from "@/data/portfolioData";

const INTEREST_CHIPS = [
  { label: "Building with AI", icon: Sparkles, tint: "bg-[#ead7f5]/75 text-[#6d3e8a]" },
  { label: "Aesthetic & Fun Games", icon: Gamepad2, tint: "bg-[#d9efe6]/80 text-[#2e6b54]" },
  { label: "Software & Full-Stack Dev", icon: Code2, tint: "bg-[#f4d6d9]/75 text-[#8c4a45]" },
  { label: "Genesis (Soccer & Sumo Bot)", icon: Bot, tint: "bg-[#fae1c8]/80 text-[#8a5124]" },
  { label: "Acrylic Marker Art", icon: Palette, tint: "bg-[#fde2ea]/80 text-[#8f3d58]" },
  { label: "Story Writing", icon: Feather, tint: "bg-[#e3e8fc]/80 text-[#3c4d8a]" },
  { label: "Internships & Entry-Level", icon: Briefcase, tint: "bg-[#f5cfc3]/75 text-[#7a3e38]" },
];

const ABOUT_PARAGRAPHS = [
  "I’m a 2nd-year Computer Science & Engineering student driven by curiosity and a love for turning ideas into meaningful, creative builds. I’m especially excited about building things with AI and crafting games that are just as good-looking as they are fun to play—blending technical problem-solving, robotics, and emerging tech with a playful spark.",
  "Outside of regular coursework, I spend my free time coding, experimenting with new tools, and bringing random ideas to life through personal projects. Right now, I’m designing the body shell for Genesis—my soccer and sumo bot getting ready for competition—alongside developing cozy games and bite-sized builds.",
  "I’ve always had a soft spot for cozy, cute aesthetics, and that naturally carries over from my games and pastel apps into offline hobbies like acrylic marker art and story writing. Whether I’m sketching with markers, drafting a story, or polishing a new prototype, I love learning by making.",
  "To me, tech is about curiosity, creativity, and steady growth—and I’m currently exploring internships and entry-level roles where I can keep learning, building, and sharpening my skills.",
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.11,
      delayChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 260, damping: 22 },
  },
};

export default function SectionWindow({ sectionId, onClose, onOpenProject }) {
  const [isMaximized, setIsMaximized] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [selectedChip, setSelectedChip] = useState("Building with AI");

  const windowTitleMap = {
    about: "About Me — Samia Akhter",
    education: "Education",
    skills: "Skills",
    projects: "All Projects",
    experience: "Experience",
    resume: "Resume",
    contact: "Contact Me",
  };

  const title = windowTitleMap[sectionId] || "Section Window";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: 12 }}
      transition={{ type: "spring", stiffness: 280, damping: 24 }}
      className={`w-full ${
        isMaximized ? "max-w-6xl" : "max-w-4xl"
      } mx-auto rounded-[24px] bg-[#fffaf6]/70 backdrop-blur-2xl border border-white/85 shadow-[0_24px_64px_rgba(44,40,39,0.18),inset_0_1px_1px_rgba(255,255,255,0.9)] overflow-hidden transition-all duration-300`}
    >
      {/* macOS Traffic-Light Title Bar */}
      <div className="h-10 px-4 flex items-center justify-between bg-white/55 border-b border-[#b98681]/20 select-none">
        <div className="flex items-center gap-2">
          <motion.button
            type="button"
            whileHover={{ scale: 1.18 }}
            whileTap={{ scale: 0.88 }}
            onClick={onClose}
            aria-label="Close window"
            title="Close"
            className="w-3.5 h-3.5 rounded-full bg-[#ff5f56] border border-[#e0443e] shadow-2xs cursor-pointer"
          />
          <motion.button
            type="button"
            whileHover={{ scale: 1.18 }}
            whileTap={{ scale: 0.88 }}
            onClick={() => setIsMinimized((prev) => !prev)}
            aria-label="Minimize or expand body"
            title={isMinimized ? "Restore" : "Collapse"}
            className="w-3.5 h-3.5 rounded-full bg-[#ffbd2e] border border-[#dea123] shadow-2xs cursor-pointer"
          />
          <motion.button
            type="button"
            whileHover={{ scale: 1.18 }}
            whileTap={{ scale: 0.88 }}
            onClick={() => setIsMaximized((prev) => !prev)}
            aria-label="Toggle window width"
            title={isMaximized ? "Normal size" : "Wider view"}
            className="w-3.5 h-3.5 rounded-full bg-[#27c93f] border border-[#1aab29] shadow-2xs cursor-pointer"
          />
        </div>

        <span
          style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
          className="text-xs font-bold text-[#2c2827]/85 tracking-wide"
        >
          {title}
        </span>

        <button
          type="button"
          onClick={onClose}
          className="text-[11px] font-bold text-[#b36c66] hover:underline cursor-pointer"
        >
          Back Home
        </button>
      </div>

      {/* Window Body */}
      {!isMinimized && (
        <div className="p-6 sm:p-8 space-y-6">
          {sectionId === "about" ? (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-6"
            >
              {/* Header Banner with Portrait + Unique Cute Ribbon Animation */}
              <motion.div
                variants={itemVariants}
                className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-5 pb-5 border-b border-[#b98681]/20"
              >
                <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
                  <div className="relative">
                    <motion.img
                      src="/images/sam.jpg"
                      alt="Samia Akhter"
                      whileHover={{ rotate: [-2, 2, 0], scale: 1.04 }}
                      transition={{ duration: 0.35 }}
                      className="w-20 h-20 rounded-2xl object-cover border-2 border-white shadow-md"
                    />
                    <motion.span
                      aria-hidden="true"
                      animate={{
                        y: [0, -5, 0],
                        rotate: [-6, 6, -6],
                      }}
                      transition={{
                        duration: 2.8,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="absolute -top-2.5 -right-2.5 px-1.5 py-0.5 rounded-full bg-white/85 border border-white text-[11px] shadow-xs select-none"
                    >
                      🎀
                    </motion.span>
                  </div>

                  <div>
                    <h1
                      style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
                      className="text-2xl sm:text-3xl font-black text-[#2c2827]"
                    >
                      Samia Akhter
                    </h1>
                    <p className="text-xs sm:text-sm font-semibold text-[#b36c66] mt-0.5">
                      2nd-Year CSE Student • AI Builds, Cozy Games &amp; Robotics
                    </p>
                    <p className="inline-flex items-center gap-1 text-xs text-[#5c514e] mt-1">
                      <MapPin className="w-3.5 h-3.5 text-[#c88a84]" />
                      <span>{CONTACT_INFO.location}</span>
                    </p>
                  </div>
                </div>

                {/* Live Genesis Competition Spotlight Pill */}
                <motion.div
                  animate={{
                    boxShadow: [
                      "0 0 0 0 rgba(200, 138, 132, 0.35)",
                      "0 0 0 8px rgba(200, 138, 132, 0)",
                    ],
                  }}
                  transition={{ duration: 2.2, repeat: Infinity }}
                  className="px-3.5 py-2 rounded-2xl bg-white/65 border border-white text-left max-w-xs"
                >
                  <div className="flex items-center gap-1.5 text-[11px] font-black text-[#b36c66]">
                    <span className="w-2 h-2 rounded-full bg-rose-400 animate-ping" />
                    <span>CURRENTLY PREPPING: GENESIS</span>
                  </div>
                  <p className="text-xs text-[#2c2827] mt-0.5 leading-snug">
                    Designing the body shell for my soccer &amp; sumo bot ahead
                    of competition!
                  </p>
                </motion.div>
              </motion.div>

              {/* Staggered Paragraphs */}
              <div className="space-y-4">
                {ABOUT_PARAGRAPHS.map((para, idx) => (
                  <motion.p
                    key={idx}
                    variants={itemVariants}
                    className="text-sm sm:text-[15px] text-[#2c2827] leading-relaxed"
                  >
                    {para}
                  </motion.p>
                ))}

                {/* Cute Sign-off Line */}
                <motion.div
                  variants={itemVariants}
                  className="pt-1 flex items-center justify-between flex-wrap gap-3"
                >
                  <motion.p
                    animate={{ x: [0, 3, 0] }}
                    transition={{
                      duration: 3.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="font-display italic text-base sm:text-lg font-semibold text-[#b36c66]"
                  >
                    Currently learning, building, experimenting, and always
                    excited about what&apos;s next ˚.🎀༘⋆
                  </motion.p>
                </motion.div>
              </div>

              {/* Staggered Interactive Interest & Hobby Chips */}
              <motion.div variants={itemVariants} className="space-y-2.5 pt-2">
                <p className="text-xs font-black uppercase tracking-wider text-[#5c514e]">
                  Interests, Builds &amp; Cozy Side-Quests
                </p>
                <div className="flex flex-wrap gap-2">
                  {INTEREST_CHIPS.map((chip) => {
                    const Icon = chip.icon;
                    const active = selectedChip === chip.label;
                    return (
                      <motion.button
                        key={chip.label}
                        type="button"
                        variants={itemVariants}
                        whileHover={{ scale: 1.06, rotate: [-1.5, 1.5, 0] }}
                        whileTap={{ scale: 0.94 }}
                        transition={{ type: "spring", stiffness: 360, damping: 18 }}
                        onClick={() => setSelectedChip(chip.label)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition cursor-pointer ${
                          chip.tint
                        } ${
                          active
                            ? "border-[#2c2827]/40 ring-2 ring-white/90 shadow-xs"
                            : "border-white/70 opacity-90 hover:opacity-100"
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{chip.label}</span>
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>

              {/* Quick Resume Action Strip */}
              <motion.div
                variants={itemVariants}
                className="pt-3 border-t border-[#b98681]/20 flex flex-wrap items-center justify-between gap-3"
              >
                <span className="text-xs text-[#5c514e]">
                  Want to see my full background and experience?
                </span>
                <div className="flex items-center gap-2">
                  <motion.a
                    href={encodeURI("/Samia Akhter Resume.pdf")}
                    download="Samia Akhter Resume.pdf"
                    whileHover={{ scale: 1.04, y: -1 }}
                    whileTap={{ scale: 0.96 }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#2c2827] text-white text-xs font-bold cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-[#f5cfc3]" />
                    <span>Download Resume</span>
                  </motion.a>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.04, y: -1 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={onClose}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/70 border border-white text-[#2c2827] text-xs font-bold cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5 text-[#c88a84]" />
                    <span>Back to Landing</span>
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          ) : (
            <div className="py-8 text-center space-y-3">
              <p className="text-sm font-bold text-[#2c2827]">
                {title} window is ready for your custom details next!
              </p>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-[#2c2827] text-white text-xs font-bold cursor-pointer"
              >
                Return to Landing Page
              </button>
            </div>
          )}
        </div>
      )}
    </motion.div>
  );
}