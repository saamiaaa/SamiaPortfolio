"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  Download,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Sparkles,
  GraduationCap,
  Mail,
  ExternalLink,
  Layers,
} from "lucide-react";
import { CONTACT_INFO } from "@/data/portfolioData";

const CAROUSEL_PHOTOS = [
  { src: "/images/1.JPEG", caption: "Team brainstorming & building moments" },
  { src: "/images/2.JPEG", caption: "Campus & tech event highlights" },
  { src: "/images/3.JPEG", caption: "Milestone & recognition snapshot" },
  { src: "/images/4.jpg", caption: "Award & achievement celebration" },
  { src: "/images/5.jpg", caption: "Hands-on session & learning lab" },
  { src: "/images/6.jpg", caption: "Project work in action" },
  { src: "/images/7.jpg", caption: "Showcase & presentation day" },
  { src: "/images/8.JPG", caption: "Collaborating & experimenting together" },
  { src: "/images/9.jpg", caption: "Creative & coding setup snapshot" },
  { src: "/images/10.jpg", caption: "Event pass & tech community memory" },
  { src: "/images/11.jpg", caption: "Event kit & milestone keepsake" },
];

const RESUME_MILESTONES = [
  {
    id: "education",
    badge: "Academic Track",
    title: "B.Sc. in CSE — East Delta University",
    detail: "Chattogram, Bangladesh • Maintaining a 3.5+ CGPA every tri-semester.",
  },
  {
    id: "hackathons",
    badge: "Hackathons & AI",
    title: "Full-Stack & AI Hackathon Builds",
    detail:
      "Built platforms like Onkur. and DengueSense combining web apps, AI/ML workflows, and rapid prototyping.",
  },
  {
    id: "robotics-games",
    badge: "Hardware, Games & UI/UX",
    title: "ESP32 Robotics, Java Games & Interface Design",
    detail:
      "Created custom-shelled ESP32 bots, Java Swing café simulation games, and Figma/Behance UI/UX case studies.",
  },
  {
    id: "opportunities",
    badge: "Open Now",
    title: "Exploring Internships & Entry-Level Roles",
    detail:
      "Eager to contribute across software engineering, full-stack development, UI/UX design, and AI projects.",
  },
];

const ORBIT_CHARMS = [
  { symbol: "♡", className: "-top-3 -left-3 text-lg text-[#c88a84]", factorX: 16, factorY: 14 },
  { symbol: "✦", className: "-top-2 -right-3 text-base text-[#b67fb3]", factorX: -18, factorY: 12 },
  { symbol: "★", className: "bottom-3 -left-4 text-sm text-[#e09f68]", factorX: 14, factorY: -16 },
  { symbol: "✿", className: "-bottom-2 right-1 text-base text-[#d47b96]", factorX: -15, factorY: -14 },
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
  const heroRef = useRef(null);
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
    }, 3400);
    return () => clearInterval(interval);
  }, [isPaused, shuffledSlides.length]);

  const handleHeroMouseMove = (e) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const x = Math.max(-1, Math.min(1, (e.clientX - cx) / 340));
    const y = Math.max(-1, Math.min(1, (e.clientY - cy) / 340));
    setCursorNorm({ x, y });
  };

  const handleHeroMouseLeave = () => {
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

  const resumeHref = encodeURI("/Samia Akhter Resume.pdf");
  const currentSlide = shuffledSlides[slideIndex] || CAROUSEL_PHOTOS[0];

  return (
    <div className="w-full max-w-5xl mx-auto space-y-20 sm:space-y-24 pt-4 pb-8">
      {/* 1. HERO SECTION */}
      <section
        id="hero"
        ref={heroRef}
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={handleHeroMouseLeave}
        className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center py-4 sm:py-8"
      >
        {/* Left: sam.jpg with Cursor Motion + Orbiting Love/Star/Cute Charms */}
        <div className="md:col-span-5 flex flex-col items-center justify-center">
          <div
            onMouseEnter={() => setIsHoveringAvatar(true)}
            onMouseLeave={() => setIsHoveringAvatar(false)}
            className="relative p-3"
          >
            {/* Soft Aura Glow Behind Portrait */}
            <motion.div
              animate={{
                scale: isHoveringAvatar ? 1.12 : 1,
                opacity: isHoveringAvatar ? 0.95 : 0.72,
                x: cursorNorm.x * 14,
                y: cursorNorm.y * 14,
              }}
              transition={{ type: "spring", stiffness: 160, damping: 20 }}
              className="absolute inset-1 rounded-[32px] bg-gradient-to-tr from-[#f5cfc3] via-[#e7b5dc]/75 to-[#f4d6d9] blur-xl pointer-events-none"
            />

            {/* Orbiting Cute Charms Around sam.jpg */}
            {ORBIT_CHARMS.map((charm, idx) => (
              <motion.span
                key={idx}
                aria-hidden="true"
                animate={{
                  x:
                    cursorNorm.x * charm.factorX +
                    (isHoveringAvatar ? Math.sin(idx * 1.7) * 8 : 0),
                  y:
                    cursorNorm.y * charm.factorY +
                    (isHoveringAvatar ? Math.cos(idx * 1.7) * 8 : 0),
                  scale: isHoveringAvatar ? 1.24 : 1,
                  rotate: cursorNorm.x * 18,
                }}
                transition={{ type: "spring", stiffness: 210, damping: 16 }}
                className={`pointer-events-none absolute z-20 select-none ${charm.className}`}
              >
                {charm.symbol}
              </motion.span>
            ))}

            {/* Portrait Image (sam.jpg) */}
            <motion.div
              animate={{
                x: cursorNorm.x * 10,
                y: cursorNorm.y * 10,
                rotateY: cursorNorm.x * 10,
                rotateX: -cursorNorm.y * 8,
              }}
              transition={{ type: "spring", stiffness: 180, damping: 18 }}
              className="relative z-10"
            >
              <img
                src="/images/sam.jpg"
                alt="Samia Akhter"
                className="w-60 h-60 sm:w-68 sm:h-68 object-cover rounded-[28px] border-2 border-white shadow-[0_18px_40px_rgba(44,40,39,0.16)]"
              />
            </motion.div>
          </div>
        </div>

        {/* Right: Bold Name, Role Line, Cute Italic Tagline, Animated Resume CTA */}
        <div className="md:col-span-7 space-y-4 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#fffaf6]/90 border border-[#b98681]/35 text-xs font-bold text-[#2c2827] shadow-2xs">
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
            coding stuffs that are cute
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
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#fffaf6]/90 border border-[#b98681]/45 text-[#2c2827] text-sm font-bold shadow-xs hover:bg-[#f4d6d9]/60 cursor-pointer"
            >
              <Layers className="w-4 h-4 text-[#c88a84]" />
              <span>Explore All Projects</span>
            </motion.button>
          </div>
        </div>
      </section>

      {/* 2. BRIEF ABOUT ME & EDUCATION */}
      <section id="about-brief" className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-7 rounded-[26px] bg-[#fffaf6]/85 backdrop-blur-xl border border-[#b98681]/30 p-6 sm:p-8 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <h2
              style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
              className="text-2xl font-black text-[#2c2827]"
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
            East Delta University in Chattogram, Bangladesh. I love exploring
            different corners of tech through playful experiments and cute
            creative touches, spanning hackathons, personal builds, and
            robotics bootcamps while keeping an eye out for internships and
            entry-level roles.
          </p>
        </div>

        <div className="md:col-span-5 rounded-[26px] bg-[#fffaf6]/85 backdrop-blur-xl border border-[#b98681]/30 p-6 sm:p-8 shadow-sm space-y-3 flex flex-col justify-between">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h2
                style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
                className="text-xl font-black text-[#2c2827] flex items-center gap-2"
              >
                <GraduationCap className="w-5 h-5 text-[#c88a84]" />
                <span>Education</span>
              </h2>
              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onOpenSection("education")}
                className="text-xs font-bold text-[#c88a84] hover:underline cursor-pointer"
              >
                Details →
              </motion.button>
            </div>

            <p className="text-sm font-bold text-[#2c2827]">
              B.Sc. in Computer Science &amp; Engineering
            </p>
            <p className="text-xs font-semibold text-[#5c514e]">
              East Delta University • Chattogram, Bangladesh
            </p>
            <p className="text-sm text-[#2c2827]/90 leading-relaxed pt-1">
              Balancing tri-semester coursework steadily with a{" "}
              <span className="font-bold text-[#c88a84]">3.5+ CGPA</span>{" "}
              every semester alongside hands-on building.
            </p>
          </div>
        </div>
      </section>

      {/* 3. MOMENTS OF APPRECIATION CAROUSEL (RANDOMIZED 1–11) */}
      <section
        id="moments-carousel"
        className="rounded-[28px] bg-[#fffaf6]/85 backdrop-blur-xl border border-[#b98681]/30 p-6 sm:p-8 shadow-sm space-y-6"
      >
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
              aria-label="Previous photo"
              className="p-2.5 rounded-xl bg-[#f8f3ee] hover:bg-[#f4d6d9]/70 border border-[#b98681]/30 text-[#2c2827] cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? "Play carousel" : "Pause carousel"}
              className="p-2.5 rounded-xl bg-[#f8f3ee] hover:bg-[#f4d6d9]/70 border border-[#b98681]/30 text-[#2c2827] cursor-pointer"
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
              aria-label="Next photo"
              className="p-2.5 rounded-xl bg-[#f8f3ee] hover:bg-[#f4d6d9]/70 border border-[#b98681]/30 text-[#2c2827] cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </motion.button>
          </div>
        </div>

        {/* Stage */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative h-72 sm:h-96 w-full rounded-2xl bg-[#f8f3ee] border border-[#b98681]/25 overflow-hidden flex items-center justify-center"
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={`${currentSlide.src}-${slideIndex}`}
              src={currentSlide.src}
              alt={currentSlide.caption}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.35 }}
              className="max-h-full max-w-full object-contain p-3"
            />
          </AnimatePresence>
        </div>

        {/* Caption & Dots */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs sm:text-sm font-semibold text-[#5c514e]">
            {currentSlide.caption}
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
      <section
        id="resume-preview"
        className="rounded-[28px] bg-[#fffaf6]/85 backdrop-blur-xl border border-[#b98681]/30 p-6 sm:p-8 shadow-sm space-y-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2
              style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
              className="text-2xl sm:text-3xl font-black text-[#2c2827]"
            >
              Resume Highlights
            </h2>
            <p className="text-xs sm:text-sm text-[#5c514e] mt-0.5">
              Hover or click any milestone to spotlight it, or grab the full PDF.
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
                className={`text-left p-4 sm:p-5 rounded-2xl border transition cursor-pointer ${
                  isActive
                    ? "bg-[#f4d6d9]/55 border-[#c88a84] shadow-md"
                    : "bg-[#f8f3ee]/85 border-[#b98681]/25 hover:border-[#c88a84]/60"
                }`}
              >
                <span className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#fffaf6] border border-[#b98681]/30 text-[#b36c66] mb-2">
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
      <footer
        id="footer-contact"
        className="rounded-[26px] bg-[#fffaf6]/90 backdrop-blur-xl border border-[#b98681]/35 p-6 sm:p-8 shadow-sm space-y-6"
      >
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
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#f8f3ee] border border-[#b98681]/35 text-xs font-bold text-[#2c2827]"
            >
              <span>GitHub</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </motion.a>

            <motion.a
              href={CONTACT_INFO.behance}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#f8f3ee] border border-[#b98681]/35 text-xs font-bold text-[#2c2827]"
            >
              <span>Behance</span>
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