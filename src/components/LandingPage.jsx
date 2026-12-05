"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  FileText,
  Download,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Sparkles,
  Mail,
  ExternalLink,
  Layers,
} from "lucide-react";
import { CONTACT_INFO } from "@/data/portfolioData";

const CAROUSEL_PHOTOS = [
  { src: "/images/1.JPEG", caption: "Team brainstorming & building moments" },
  { src: "/images/2.JPEG", caption: "Prompt Engineering Competition" },
  { src: "/images/3.JPEG", caption: "Milestone & recognition snapshot" },
  { src: "/images/4.jpg", caption: "Award & achievement celebration" },
  { src: "/images/5.jpg", caption: "Robotics bootcamp" },
  { src: "/images/6.jpg", caption: "Soccer bot development" },
  { src: "/images/7.jpg", caption: "EDU AI Engineering Hackathon 2026" },
  { src: "/images/8.JPG", caption: "Collaborating & experimenting together" },
  { src: "/images/9.jpg", caption: "A snapshot of my first little game on itch.io" },
  { src: "/images/10.jpg", caption: "Event pass & tech community memory" },
  { src: "/images/11.jpg", caption: "Certificate and Crest" },
];

const TINY_PARTICLES = [
  { top: "8%", left: "6%", size: 5, color: "#c88a84", factor: 18 },
  { top: "14%", left: "88%", size: 6, color: "#b67fb3", factor: -22 },
  { top: "28%", left: "16%", size: 4, color: "#e09f68", factor: 26 },
  { top: "36%", left: "78%", size: 5, color: "#d47b96", factor: -16 },
  { top: "52%", left: "10%", size: 6, color: "#c88a84", factor: 20 },
  { top: "58%", left: "92%", size: 4, color: "#b67fb3", factor: -24 },
  { top: "72%", left: "22%", size: 5, color: "#d47b96", factor: 15 },
  { top: "78%", left: "82%", size: 6, color: "#e09f68", factor: -19 },
  { top: "20%", left: "48%", size: 4, color: "#c88a84", factor: 12 },
  { top: "45%", left: "54%", size: 5, color: "#b67fb3", factor: -14 },
  { top: "66%", left: "50%", size: 4, color: "#e09f68", factor: 17 },
  { top: "88%", left: "45%", size: 5, color: "#c88a84", factor: -12 },
];

const CAROUSEL_PARTICLES = [
  { top: "-10px", left: "8%", size: 7, color: "#c88a84", dx: 14, dy: -10, dur: 3.4 },
  { top: "18%", left: "-12px", size: 6, color: "#b67fb3", dx: -12, dy: 12, dur: 3.8 },
  { bottom: "16%", left: "-10px", size: 8, color: "#e09f68", dx: 10, dy: 14, dur: 4.1 },
  { bottom: "-10px", left: "24%", size: 6, color: "#d47b96", dx: -14, dy: -10, dur: 3.6 },
  { top: "-12px", left: "52%", size: 6, color: "#b67fb3", dx: 12, dy: -12, dur: 4.0 },
  { top: "-10px", right: "14%", size: 7, color: "#e09f68", dx: -12, dy: -12, dur: 3.5 },
  { top: "24%", right: "-12px", size: 6, color: "#c88a84", dx: 12, dy: 12, dur: 3.9 },
  { bottom: "20%", right: "-10px", size: 8, color: "#d47b96", dx: -12, dy: 10, dur: 3.7 },
  { bottom: "-10px", right: "22%", size: 6, color: "#c88a84", dx: 14, dy: 10, dur: 4.2 },
];

const RESUME_MILESTONES = [
  {
    id: "education",
    badge: "Education & CGPA",
    title: "B.Sc. in CSE — East Delta University (2025 – Present)",
    detail:
      "Chattogram, Bangladesh • Maintaining a 3.5+ CGPA (3.84/4.00) and a Sub-Executive Member in the Robotics Club.",
  },
  {
    id: "hackathons",
    badge: "AI/ML & Full-Stack Builds",
    title: "DengueSense & Onkur.",
    detail:
      "Built an AI dengue outbreak forecasting platform across 60 wards and Onkur., a student career & opportunity hub.",
  },
  {
    id: "achievements",
    badge: "Recognition & Leadership",
    title: "Prompt War 1st Runner-Up, Debate & Leadership",
    detail:
      "Placed 1st Runner-Up in Prompt War, 3rd in English debate on UN Veto Power, led a March Past team, and attended CMU-Q MindCraft.",
  },
  {
    id: "opportunities",
    badge: "Open Now",
    title: "Exploring Internships & Entry-Level Roles",
    detail:
      "Ready to contribute across front-end/full-stack engineering, UI/UX design, and AI-powered applications.",
  },
];

const ORBIT_CHARMS = [
  { symbol: "♡", className: "-top-3 -left-3 text-xl text-[#c88a84]", factorX: 18, factorY: 16 },
  { symbol: "✦", className: "-top-2 -right-3 text-lg text-[#b67fb3]", factorX: -20, factorY: 14 },
  { symbol: "★", className: "bottom-3 -left-4 text-base text-[#e09f68]", factorX: 16, factorY: -18 },
  { symbol: "✿", className: "-bottom-2 right-1 text-lg text-[#d47b96]", factorX: -17, factorY: -16 },
];

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function LandingPage({ onOpenSection, onOpenAllProjects }) {
  const containerRef = useRef(null);
  const [cursorNorm, setCursorNorm] = useState({ x: 0, y: 0 });
  const [isHoveringAvatar, setIsHoveringAvatar] = useState(false);

  const [shuffledSlides, setShuffledSlides] = useState(CAROUSEL_PHOTOS);
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [activeMilestoneId, setActiveMilestoneId] = useState("education");

  useEffect(() => {
    setShuffledSlides(shuffleArray(CAROUSEL_PHOTOS));
  }, []);

  useEffect(() => {
    if (isPaused || shuffledSlides.length === 0) return;
    const interval = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % shuffledSlides.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [isPaused, shuffledSlides.length]);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const x = Math.max(-1, Math.min(1, (e.clientX - cx) / 420));
    const y = Math.max(-1, Math.min(1, (e.clientY - cy) / 420));
    setCursorNorm({ x, y });
  };

  const handleMouseLeave = () => {
    setCursorNorm({ x: 0, y: 0 });
    setIsHoveringAvatar(false);
  };

  const nextSlide = () => {
    setSlideIndex((prev) => (prev + 1) % shuffledSlides.length);
  };

  const prevSlide = () => {
    setSlideIndex((prev) =>
      prev === 0 ? shuffledSlides.length - 1 : prev - 1
    );
  };

  const total = shuffledSlides.length;
  const prevIndex = total ? (slideIndex - 1 + total) % total : 0;
  const nextIndex = total ? (slideIndex + 1) % total : 0;

  const resumeHref = encodeURI("/Samia Akhter Resume.pdf");
  const glassCardClass =
    "relative z-10 rounded-[28px] bg-white/35 backdrop-blur-2xl border border-white/80 shadow-[0_8px_32px_rgba(44,40,39,0.08),inset_0_1px_1px_rgba(255,255,255,0.85)] p-6 sm:p-8";

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-5xl mx-auto space-y-20 sm:space-y-24 pt-4 pb-8"
    >
      {/* Tiny Cursor-Reactive Particles Behind Glass Cards */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        {TINY_PARTICLES.map((p, i) => (
          <motion.span
            key={i}
            animate={{
              x: cursorNorm.x * p.factor,
              y: cursorNorm.y * p.factor,
            }}
            transition={{ type: "spring", stiffness: 120, damping: 18 }}
            style={{
              top: p.top,
              left: p.left,
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
            }}
            className="absolute rounded-full opacity-55"
          />
        ))}
      </div>

      {/* 1. HERO SECTION */}
      <section
        id="hero"
        className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center py-4 sm:py-8"
      >
        {/* Left: Larger sam.jpg + Cursor Motion + Orbiting Cute Charms */}
        <div className="md:col-span-5 flex flex-col items-center justify-center">
          <div
            onMouseEnter={() => setIsHoveringAvatar(true)}
            onMouseLeave={() => setIsHoveringAvatar(false)}
            className="relative p-3"
          >
            <motion.div
              animate={{
                scale: isHoveringAvatar ? 1.14 : 1,
                opacity: isHoveringAvatar ? 0.95 : 0.75,
                x: cursorNorm.x * 16,
                y: cursorNorm.y * 16,
              }}
              transition={{ type: "spring", stiffness: 160, damping: 20 }}
              className="absolute inset-1 rounded-[34px] bg-gradient-to-tr from-[#f5cfc3] via-[#e7b5dc]/80 to-[#f4d6d9] blur-xl pointer-events-none"
            />

            {ORBIT_CHARMS.map((charm, idx) => (
              <motion.span
                key={idx}
                aria-hidden="true"
                animate={{
                  x:
                    cursorNorm.x * charm.factorX +
                    (isHoveringAvatar ? Math.sin(idx * 1.7) * 9 : 0),
                  y:
                    cursorNorm.y * charm.factorY +
                    (isHoveringAvatar ? Math.cos(idx * 1.7) * 9 : 0),
                  scale: isHoveringAvatar ? 1.25 : 1,
                  rotate: cursorNorm.x * 18,
                }}
                transition={{ type: "spring", stiffness: 210, damping: 16 }}
                className={`pointer-events-none absolute z-20 select-none ${charm.className}`}
              >
                {charm.symbol}
              </motion.span>
            ))}

            <motion.div
              animate={{
                x: cursorNorm.x * 12,
                y: cursorNorm.y * 12,
                rotateY: cursorNorm.x * 10,
                rotateX: -cursorNorm.y * 8,
              }}
              transition={{ type: "spring", stiffness: 180, damping: 18 }}
              className="relative z-10"
            >
              <img
                src="/images/sam.jpg"
                alt="Samia Akhter"
                className="w-64 h-64 sm:w-80 sm:h-80 object-cover rounded-[30px] border-2 border-white shadow-[0_20px_44px_rgba(44,40,39,0.18)]"
              />
            </motion.div>
          </div>
        </div>

        {/* Right: Bold Name, Role Line, Cute Italic Tagline, Animated Buttons */}
        <div className="md:col-span-7 space-y-4 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/45 backdrop-blur-md border border-white/80 text-xs font-bold text-[#2c2827] shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-[#c88a84]" />
            <span>{CONTACT_INFO.status}</span>
          </div>

          <h1
            style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
            className="text-4xl sm:text-5xl font-black tracking-tight text-[#2c2827] leading-[1.08]"
          >
            Samia Akhter
          </h1>

          <p
            style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
            className="text-sm sm:text-base font-bold text-[#2c2827]/90 leading-snug"
          >
            CSE Undergraduate | Aspiring AI Engineer | Full-Stack Developer |
            Designer | Robotics Enthusiast
          </p>

          <p className="font-display italic text-lg sm:text-xl text-[#b36c66]">
            coding stuffs that are cute⋆.𐙚 ̊
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-3">
            <motion.a
              href="#resume-preview"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 360, damping: 20 }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#2c2827] text-white text-sm font-bold shadow-md hover:bg-[#3d3735] cursor-pointer"
            >
              <FileText className="w-4 h-4 text-[#f5cfc3]" />
              <span>Go to Resume</span>
            </motion.a>

            <motion.button
              type="button"
              onClick={onOpenAllProjects}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 360, damping: 20 }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white/45 backdrop-blur-md border border-white/80 text-[#2c2827] text-sm font-bold shadow-xs hover:bg-white/65 cursor-pointer"
            >
              <Layers className="w-4 h-4 text-[#c88a84]" />
              <span>Explore All Projects</span>
            </motion.button>
          </div>
        </div>
      </section>

      {/* 2. BRIEF ABOUT ME (INCLUDES EDUCATION BRIEFLY INSIDE) */}
      <section id="about-brief" className={glassCardClass}>
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2
              style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
              className="text-2xl sm:text-3xl font-black text-[#2c2827]"
            >
              About Me
            </h2>
            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onOpenSection("about")}
              className="text-xs font-bold text-[#c88a84] hover:underline cursor-pointer"
            >
              Open Full Window →
            </motion.button>
          </div>

          <p className="text-sm sm:text-[15px] text-[#2c2827] leading-relaxed">
            Hi, I’m Samia Akhter—a Computer Science &amp; Engineering student at
            East Delta University in Chattogram, Bangladesh, maintaining a{" "}
            <span className="font-bold text-[#b36c66]">3.5+ CGPA</span> across
            tri-semesters while diving into hackathons, personal builds, and
            robotics bootcamps. I love exploring diverse fields of tech with
            playful experiments and cute creative touches as I look for
            internship and entry-level opportunities.
          </p>
        </div>
      </section>

      {/* 3. MOMENTS OF APPRECIATION MULTI-CARD CAROUSEL + ORBITING PARTICLES */}
      <section id="moments-carousel" className={`${glassCardClass} space-y-6`}>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 text-center sm:text-left">
          <div>
            <h2
              style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
              className="text-2xl sm:text-3xl font-black text-[#2c2827]"
            >
              Moments of Appreciation
            </h2>
            <p className="font-display italic text-base sm:text-lg text-[#b36c66] mt-0.5">
              little snapshots of experiences, wins, and memories I got to capture
            </p>
          </div>

          <div className="flex items-center justify-center gap-2">
            <motion.button
              type="button"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={prevSlide}
              aria-label="Previous slide"
              className="p-2.5 rounded-xl bg-white/45 hover:bg-white/70 border border-white/80 text-[#2c2827] cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? "Play carousel" : "Pause carousel"}
              className="p-2.5 rounded-xl bg-white/45 hover:bg-white/70 border border-white/80 text-[#2c2827] cursor-pointer"
            >
              {isPaused ? (
                <Play className="w-4 h-4 text-[#c88a84]" />
              ) : (
                <Pause className="w-4 h-4 text-[#c88a84]" />
              )}
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={nextSlide}
              aria-label="Next slide"
              className="p-2.5 rounded-xl bg-white/45 hover:bg-white/70 border border-white/80 text-[#2c2827] cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </motion.button>
          </div>
        </div>

        {/* Multi-Card Center Focus Stage + Particles Moving Around It */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative"
        >
          {/* Animated Particles Moving Around the Carousel */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed sm:absolute inset-0 z-20 overflow-visible"
          >
            {CAROUSEL_PARTICLES.map((pt, idx) => (
              <motion.span
                key={idx}
                animate={{
                  x: [0, pt.dx + cursorNorm.x * 10, 0],
                  y: [0, pt.dy + cursorNorm.y * 10, 0],
                  scale: [1, 1.35, 1],
                  opacity: [0.45, 0.85, 0.45],
                }}
                transition={{
                  duration: pt.dur,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{
                  top: pt.top,
                  left: pt.left,
                  right: pt.right,
                  bottom: pt.bottom,
                  width: pt.size,
                  height: pt.size,
                  backgroundColor: pt.color,
                }}
                className="absolute rounded-full shadow-[0_0_8px_rgba(200,138,132,0.45)]"
              />
            ))}
          </div>

          <div className="relative h-72 sm:h-96 w-full rounded-2xl bg-white/30 border border-white/80 overflow-hidden flex items-center justify-center px-3 sm:px-6">
            {/* Left Peek Card */}
            {total > 1 && (
              <button
                type="button"
                onClick={prevSlide}
                aria-label="View previous photo"
                className="hidden sm:flex items-center justify-center w-1/4 h-[76%] -ml-8 mr-3 rounded-2xl bg-white/35 border border-white/75 overflow-hidden opacity-60 hover:opacity-85 scale-95 transition cursor-pointer shrink-0"
              >
                <img
                  src={shuffledSlides[prevIndex]?.src}
                  alt={shuffledSlides[prevIndex]?.caption}
                  className="w-full h-full object-cover"
                />
              </button>
            )}

            {/* Center Featured Card */}
            <motion.div
              key={`${shuffledSlides[slideIndex]?.src}-${slideIndex}`}
              initial={{ opacity: 0.4, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 220, damping: 24 }}
              className="w-full sm:w-3/5 h-[88%] rounded-2xl bg-white/60 border-2 border-white shadow-[0_14px_32px_rgba(44,40,39,0.14)] overflow-hidden flex items-center justify-center z-10 shrink-0"
            >
              <img
                src={shuffledSlides[slideIndex]?.src}
                alt={shuffledSlides[slideIndex]?.caption}
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Right Peek Card */}
            {total > 1 && (
              <button
                type="button"
                onClick={nextSlide}
                aria-label="View next photo"
                className="hidden sm:flex items-center justify-center w-1/4 h-[76%] ml-3 -mr-8 rounded-2xl bg-white/35 border border-white/75 overflow-hidden opacity-60 hover:opacity-85 scale-95 transition cursor-pointer shrink-0"
              >
                <img
                  src={shuffledSlides[nextIndex]?.src}
                  alt={shuffledSlides[nextIndex]?.caption}
                  className="w-full h-full object-cover"
                />
              </button>
            )}

            {/* Floating Left & Right Arrow Buttons on Carousel Edges */}
            <motion.button
              type="button"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.92 }}
              onClick={prevSlide}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-white/75 backdrop-blur-md border border-white shadow-md flex items-center justify-center text-[#2c2827] hover:bg-white/95 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.92 }}
              onClick={nextSlide}
              aria-label="Next image"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-white/75 backdrop-blur-md border border-white shadow-md flex items-center justify-center text-[#2c2827] hover:bg-white/95 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </motion.button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs sm:text-sm font-semibold text-[#5c514e]">
            {shuffledSlides[slideIndex]?.caption}
          </p>
          <div className="flex items-center gap-1.5 flex-wrap justify-center">
            {shuffledSlides.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setSlideIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === slideIndex
                    ? "w-6 bg-[#c88a84]"
                    : "w-2 bg-[#b98681]/35 hover:bg-[#b98681]/65"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE HIGHLIGHTED MILESTONE RESUME CARD */}
      <section id="resume-preview" className={`${glassCardClass} space-y-6`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2
              style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
              className="text-2xl sm:text-3xl font-black text-[#2c2827]"
            >
              Resume Highlights
            </h2>
            <p className="text-xs sm:text-sm text-[#5c514e] mt-0.5">
              Hover or click any milestone to highlight it, or download the resume PDF.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <motion.a
              href={resumeHref}
              download="Samia Akhter Resume.pdf"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 360, damping: 20 }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2c2827] text-white text-xs font-bold shadow-xs hover:bg-[#3d3735] cursor-pointer"
            >
              <Download className="w-4 h-4 text-[#f5cfc3]" />
              <span>Download Resume</span>
            </motion.a>

            <motion.button
              type="button"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 360, damping: 20 }}
              onClick={() => onOpenSection("resume")}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#c88a84] text-white text-xs font-bold shadow-xs hover:brightness-105 cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>Open Resume Window</span>
            </motion.button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {RESUME_MILESTONES.map((item) => {
            const isActive = activeMilestoneId === item.id;
            return (
              <motion.button
                key={item.id}
                type="button"
                onMouseEnter={() => setActiveMilestoneId(item.id)}
                onClick={() => setActiveMilestoneId(item.id)}
                animate={{
                  scale: isActive ? 1.015 : 1,
                }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className={`text-left p-4 sm:p-5 rounded-2xl border backdrop-blur-xl transition cursor-pointer ${
                  isActive
                    ? "bg-white/65 border-white shadow-[0_8px_24px_rgba(200,138,132,0.18),inset_0_1px_0_rgba(255,255,255,0.9)]"
                    : "bg-white/30 border-white/65 hover:bg-white/45 hover:border-white/85"
                }`}
              >
                <span className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white/70 text-[#b36c66] mb-2">
                  {item.badge}
                </span>
                <h3
                  style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
                  className="text-sm sm:text-base font-black text-[#2c2827]"
                >
                  {item.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#5c514e] mt-1 leading-relaxed">
                  {item.detail}
                </p>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* 5. FOOTER (BRIEF CONTACT ME + COPYRIGHT) */}
      <footer id="footer-contact" className={`${glassCardClass} space-y-6`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h2
              style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
              className="text-2xl font-black text-[#2c2827]"
            >
              Contact Me
            </h2>
            <p className="text-xs sm:text-sm text-[#5c514e] max-w-xl">
              Have an internship, project collaboration, or cute idea in mind?
              Let’s connect!
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <motion.a
              href={`mailto:${CONTACT_INFO.email}`}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2c2827] text-white text-xs font-bold shadow-xs"
            >
              <Mail className="w-4 h-4 text-[#f5cfc3]" />
              <span>{CONTACT_INFO.email}</span>
            </motion.a>

            <motion.a
              href={CONTACT_INFO.github}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/45 border border-white/80 text-xs font-bold text-[#2c2827]"
            >
              <span>GitHub</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </motion.a>

            <motion.a
              href={CONTACT_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/45 border border-white/80 text-xs font-bold text-[#2c2827]"
            >
              <span>LinkedIn</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </motion.a>
          </div>
        </div>

        <div className="pt-4 border-t border-[#b98681]/20 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#5c514e]">
          <span>© 2026 Samia Akhter. All rights reserved.</span>
          <span>{CONTACT_INFO.location}</span>
        </div>
      </footer>
    </div>
  );
}