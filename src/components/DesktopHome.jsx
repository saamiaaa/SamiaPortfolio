"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Sparkles, FolderGit2, FileText, Mail } from "lucide-react";
import { CONTACT_INFO, DOCK_PROJECTS } from "@/data/portfolioData";

const SPEECH_LINES = [
  "Hi! Welcome to SamiaOS ✨",
  "CSE Undergrad • Full-Stack & AI Builder 💻",
  "Click any app in the Dock below! 🚀",
];

export default function DesktopHome({ onSelectSection, onOpenProject }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [speechIdx, setSpeechIdx] = useState(0);
  const [showBubble, setShowBubble] = useState(true);
  const [isHopping, setIsHopping] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const normX = Math.max(-1, Math.min(1, (e.clientX - centerX) / 260));
    const normY = Math.max(-1, Math.min(1, (e.clientY - centerY) / 260));
    setTilt({
      rotateX: Number((-normY * 12).toFixed(2)),
      rotateY: Number((normX * 14).toFixed(2)),
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const handleAvatarClick = () => {
    setIsHopping(true);
    setSpeechIdx((prev) => (prev + 1) % SPEECH_LINES.length);
    setShowBubble(true);
    setTimeout(() => setIsHopping(false), 500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="w-full max-w-4xl mx-auto rounded-[28px] bg-[#fffaf6]/80 backdrop-blur-2xl border border-[#b98681]/35 shadow-[0_20px_50px_rgba(44,40,39,0.12)] overflow-hidden"
    >
      {/* macOS Window Title Bar */}
      <div className="h-10 px-4 flex items-center justify-between bg-[#f8f3ee]/90 border-b border-[#b98681]/25">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#ff5f57] border border-black/10" />
          <span className="w-3 h-3 rounded-full bg-[#febc2e] border border-black/10" />
          <span className="w-3 h-3 rounded-full bg-[#28c840] border border-black/10" />
        </div>
        <span className="text-xs font-semibold text-[#5c514e]">
          Welcome.app — SamiaOS
        </span>
        <span className="w-10" />
      </div>

      {/* Main Window Content */}
      <div className="p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        {/* Left Column: Cursor-Tracking Animated Avatar */}
        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onClick={handleAvatarClick}
          title="Click me!"
          style={{ perspective: "900px" }}
          className="md:col-span-5 relative flex flex-col items-center justify-center cursor-pointer select-none py-4"
        >
          {/* Soft Pastel Aura Glow */}
          <div className="absolute w-56 h-56 rounded-full bg-gradient-to-tr from-[#f5cfc3] via-[#e7b5dc]/65 to-[#f4d6d9] blur-xl opacity-80 pointer-events-none" />

          {/* Floating Speech Bubble */}
          <motion.div
            animate={{
              opacity: showBubble ? 1 : 0,
              y: showBubble ? 0 : 6,
            }}
            className="relative z-20 mb-3 px-3.5 py-1.5 rounded-full bg-[#fffaf6] border border-[#c88a84] shadow-sm text-xs font-semibold text-[#2c2827] whitespace-nowrap"
          >
            {SPEECH_LINES[speechIdx]}
          </motion.div>

          {/* 3D Tilting + Floating Portrait */}
          <motion.div
            animate={{
              rotateX: tilt.rotateX,
              rotateY: tilt.rotateY,
              y: isHopping ? [0, -18, 2, 0] : [0, -8, 0],
              scale: isHopping ? [1, 1.05, 0.98, 1] : 1,
            }}
            transition={
              isHopping
                ? { duration: 0.48, ease: "easeOut" }
                : {
                    y: { duration: 3.8, repeat: Infinity, ease: "easeInOut" },
                    rotateX: { duration: 0.15 },
                    rotateY: { duration: 0.15 },
                  }
            }
            style={{ transformStyle: "preserve-3d" }}
            className="relative z-10"
          >
            <img
              src="/images/avatar.jpeg"
              alt={CONTACT_INFO.name}
              className="w-52 h-52 sm:w-56 sm:h-56 object-cover rounded-[28px] border-2 border-white shadow-[0_16px_30px_rgba(44,40,39,0.18)]"
            />
            <span className="absolute -top-2 -right-2 text-[#c88a84] text-lg animate-pulse">
              ✦
            </span>
            <span className="absolute -bottom-2 -left-2 text-[#b67fb3] text-base animate-bounce">
              ♡
            </span>
          </motion.div>

          <span className="relative z-10 mt-3 text-[11px] font-medium text-[#5c514e]">
            Move cursor or click avatar ✨
          </span>
        </div>

        {/* Right Column: Intro & Quick Actions */}
        <div className="md:col-span-7 space-y-4 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f4d6d9]/70 border border-[#c88a84]/40 text-xs font-semibold text-[#2c2827]">
            <Sparkles className="w-3.5 h-3.5 text-[#c88a84]" />
            <span>{CONTACT_INFO.status}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#2c2827]">
            Hi, I’m {CONTACT_INFO.name}
          </h1>

          <p className="text-sm sm:text-[15px] font-medium text-[#5c514e] leading-relaxed">
            {CONTACT_INFO.role}. I love crafting thoughtful user interfaces,
            full-stack web applications, AI-driven solutions, and cozy interactive
            experiences.
          </p>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 pt-1">
            <button
              onClick={() => onSelectSection("projects")}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2c2827] text-white text-xs font-semibold hover:opacity-90 transition cursor-pointer shadow-xs"
            >
              <FolderGit2 className="w-3.5 h-3.5" /> Explore Projects
            </button>
            <button
              onClick={() => onSelectSection("resume")}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#c88a84] text-white text-xs font-semibold hover:opacity-90 transition cursor-pointer shadow-xs"
            >
              <FileText className="w-3.5 h-3.5" /> View Resume
            </button>
            <button
              onClick={() => onSelectSection("contact")}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#f8f3ee] border border-[#b98681]/40 text-[#2c2827] text-xs font-semibold hover:bg-[#f4d6d9]/50 transition cursor-pointer"
            >
              <Mail className="w-3.5 h-3.5 text-[#c88a84]" /> Contact Me
            </button>
          </div>

          {/* Featured Apps Quick Launch Strip */}
          <div className="pt-3 border-t border-[#b98681]/20">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#5c514e] mb-2">
              Quick Launch from Dock
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-2">
              {DOCK_PROJECTS.map((proj) => (
                <button
                  key={proj.id}
                  onClick={() => onOpenProject(proj)}
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#f8f3ee] hover:bg-[#f4d6d9]/70 border border-[#b98681]/25 text-xs font-medium transition cursor-pointer"
                >
                  <img
                    src={proj.icon}
                    alt={proj.title}
                    className="w-4 h-4 rounded object-cover"
                  />
                  <span>{proj.title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}