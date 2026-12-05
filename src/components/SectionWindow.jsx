"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
  GraduationCap,
  BookOpen,
  Award,
  Cpu,
  Layers,
  HeartHandshake,
  Terminal,
  ExternalLink,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  FolderKanban,
  Calendar,
  Languages,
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

const CURRENT_COURSES = [
  "Java OOP (Theory & Lab)",
  "Humanities (Macro & Micro Economics)",
  "Discrete Math",
  "Electronic Devices & Circuits (Theory & Lab)",
];

const SCHOOL_HIGHLIGHTS = [
  "GPA 5.00 in 10th Standard",
  "GPA 5.00 in 12th Standard",
  "House Prefect (College / 11th–12th Years)",
  "National-Level Writing Winner — Bangladesh Embassy, Doha",
  "Debate Winner — UN Veto Power",
  "Writing Section Editor — School Magazine",
  "Active in Diverse Cultural Competitions",
];

const LANGUAGES_LIST = [
  {
    language: "Bengali",
    proficiency: "Native",
    badgeTint: "bg-[#d9efe6]/85 text-[#2e6b54] border-[#b7e0cf]",
  },
  {
    language: "English",
    proficiency: "Fluent / Professional",
    badgeTint: "bg-[#ead7f5]/85 text-[#6d3e8a] border-[#d8ccf2]",
  },
  {
    language: "Hindi",
    proficiency: "Conversational",
    badgeTint: "bg-[#fae1c8]/85 text-[#8a5124] border-[#f2cfa8]",
  },
];

const DEVICON_BASE = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

const SKILL_CATEGORIES = [
  { id: "all", label: "All Skills" },
  { id: "programming", label: "Programming" },
  { id: "backend-db", label: "Backend & DB" },
  { id: "frameworks", label: "Frameworks & Libs" },
  { id: "tools", label: "Tools & Platforms" },
  { id: "design", label: "Design Tools" },
  { id: "robotics", label: "Robotics & IoT" },
  { id: "cs-soft", label: "CS & Soft Skills" },
];

const SKILL_ITEMS = [
  // Programming
  { name: "HTML", category: "programming", iconUrl: `${DEVICON_BASE}/html5/html5-original.svg` },
  { name: "CSS", category: "programming", iconUrl: `${DEVICON_BASE}/css3/css3-original.svg` },
  { name: "C", category: "programming", iconUrl: `${DEVICON_BASE}/c/c-original.svg` },
  { name: "C++", category: "programming", iconUrl: `${DEVICON_BASE}/cplusplus/cplusplus-original.svg` },
  { name: "Java", category: "programming", iconUrl: `${DEVICON_BASE}/java/java-original.svg` },
  { name: "JavaScript", category: "programming", iconUrl: `${DEVICON_BASE}/javascript/javascript-original.svg` },
  { name: "Python", category: "programming", iconUrl: `${DEVICON_BASE}/python/python-original.svg` },

  // Backend & Databases
  { name: "Node.js", category: "backend-db", iconUrl: `${DEVICON_BASE}/nodejs/nodejs-original.svg` },
  { name: "REST APIs", category: "backend-db", iconUrl: `${DEVICON_BASE}/fastapi/fastapi-original.svg` },
  { name: "MongoDB", category: "backend-db", iconUrl: `${DEVICON_BASE}/mongodb/mongodb-original.svg` },

  // Frameworks & Libraries
  { name: "Tailwind CSS", category: "frameworks", iconUrl: `${DEVICON_BASE}/tailwindcss/tailwindcss-original.svg` },
  { name: "Java Swing", category: "frameworks", iconUrl: `${DEVICON_BASE}/java/java-original.svg` },
  { name: "Next.js", category: "frameworks", iconUrl: `${DEVICON_BASE}/nextjs/nextjs-original.svg` },
  { name: "NumPy", category: "frameworks", iconUrl: `${DEVICON_BASE}/numpy/numpy-original.svg` },
  { name: "Pandas", category: "frameworks", iconUrl: `${DEVICON_BASE}/pandas/pandas-original.svg` },
  { name: "Scikit-learn", category: "frameworks", iconUrl: `${DEVICON_BASE}/scikitlearn/scikitlearn-original.svg` },
  { name: "FastAPI", category: "frameworks", iconUrl: `${DEVICON_BASE}/fastapi/fastapi-original.svg` },

  // Tools & Platforms
  { name: "Code::Blocks", category: "tools", iconUrl: `${DEVICON_BASE}/codeblocks/codeblocks-original.svg` },
  { name: "GitHub", category: "tools", iconUrl: `${DEVICON_BASE}/github/github-original.svg` },
  { name: "Git", category: "tools", iconUrl: `${DEVICON_BASE}/git/git-original.svg` },
  { name: "VS Code", category: "tools", iconUrl: `${DEVICON_BASE}/vscode/vscode-original.svg` },
  { name: "Eclipse", category: "tools", iconUrl: `${DEVICON_BASE}/eclipse/eclipse-original.svg` },
  { name: "Arduino", category: "tools", iconUrl: `${DEVICON_BASE}/arduino/arduino-original.svg` },
  { name: "MS Office", category: "tools", iconUrl: "https://cdn.simpleicons.org/microsoftoffice/D83B01" },
  { name: "Google Workspace", category: "tools", iconUrl: "https://cdn.simpleicons.org/google/4285F4" },

  // Design Tools
  { name: "Figma", category: "design", iconUrl: `${DEVICON_BASE}/figma/figma-original.svg` },
  { name: "Adobe XD", category: "design", iconUrl: `${DEVICON_BASE}/xd/xd-original.svg` },
  { name: "Canva", category: "design", iconUrl: `${DEVICON_BASE}/canva/canva-original.svg` },
  { name: "Fusion 360", category: "design", iconUrl: "https://cdn.simpleicons.org/autodesk/0696D7" },

  // Robotics & IoT
  { name: "ESP32", category: "robotics", iconUrl: `${DEVICON_BASE}/arduino/arduino-original.svg` },
  { name: "Microcontrollers", category: "robotics", badgeText: "MCU" },
  { name: "Motor Control", category: "robotics", badgeText: "2WD" },
  { name: "Robotics Concepts", category: "robotics", badgeText: "BOT" },

  // CS Fundamentals & Soft Skills
  { name: "Data Structures & Algorithms", category: "cs-soft", badgeText: "DSA" },
  { name: "Object-Oriented Programming", category: "cs-soft", badgeText: "OOP" },
  { name: "Operating Systems", category: "cs-soft", badgeText: "OS" },
  { name: "Teamwork", category: "cs-soft", soft: true },
  { name: "Adaptability", category: "cs-soft", soft: true },
  { name: "Communication", category: "cs-soft", soft: true },
  { name: "Multitasking", category: "cs-soft", soft: true },
  { name: "Attention to Detail", category: "cs-soft", soft: true },
];

const PROJECTS_DATA = [
  {
    id: "cravya",
    title: "Cravya",
    category: "UX/UI Design",
    filterKey: "design",
    date: "April 2025 – May 2025",
    accentTag: "Mobile Food Delivery Concept",
    accentBadgeClass: "bg-[#fde2ea]/90 text-[#8f3d58] border-[#f4b6c2]",
    images: [
      { src: "/images/cravya.png", alt: "Cravya mobile food delivery UI/UX showcase" },
    ],
    summary:
      "My first UX/UI design project—a budget-friendly, mobile-first food delivery app built with students in Qatar in mind. Working solo from research and wireframing to prototyping (with ChatGPT assisting on visual concepts), I focused on clean simplicity, subtle motion, and playful touches to make everyday craving runs enjoyable.",
    highlights: [
      "Figma — Designed and prototyped the mobile app screens",
      "Canva — Created the logo and imported graphic elements",
      "ChatGPT — Assisted with visual ideation",
    ],
    techStack: ["Figma", "Canva", "ChatGPT", "Mobile UX/UI"],
    links: [
      {
        label: "Behance Case Study",
        url: "https://www.behance.net/gallery/226259405/Cravya-A-fun-way-to-fix-your-food-cravings",
      },
    ],
  },
  {
    id: "watheefa-qatar",
    title: "Watheefa Qatar",
    category: "UX/UI & Web Design",
    filterKey: "design",
    date: "Dec 2025 – May 2026",
    accentTag: "Career & Recruitment Platform",
    accentBadgeClass: "bg-[#ead7f5]/90 text-[#6d3e8a] border-[#d8ccf2]",
    images: [
      { src: "/images/Watheefa.png", alt: "Watheefa Qatar platform UI design" },
    ],
    summary:
      "A job discovery and recruitment platform tailored for residents in Qatar to simplify browsing roles while helping employers post openings and track applications. Shaped through independent research, competitor/inspiration exploration, and AI-assisted visual assets to balance clarity, interactivity, and visual appeal.",
    highlights: [
      "Independent UX research and visual direction inspired by modern job & product platforms",
      "Designed workflows for both job seekers exploring roles and employers managing listings",
      "Used AI tools to generate complementary visual assets",
    ],
    techStack: ["UX/UI Design", "Web Interface", "AI Visuals"],
    links: [
      {
        label: "Behance Project",
        url: "https://www.behance.net/gallery/258043599/Watheefa-Qatar",
      },
    ],
  },
  {
    id: "denguesense-ai",
    title: "DengueSense AI",
    category: "AI / ML Web Prediction System",
    filterKey: "ai-web",
    date: "Nov 2026",
    accentTag: "Hackathon • Top 30 of ~70 Teams",
    accentBadgeClass: "bg-[#d9efe6]/90 text-[#2e6b54] border-[#b7e0cf]",
    images: [
      { src: "/images/DengueSense.png", alt: "DengueSense AI ward surveillance and outbreak prediction interface" },
    ],
    summary:
      "Built during an AI Engineering hackathon around a problem statement to forecast dengue cases, DengueSense is a web-based outbreak prediction and risk-management system for Bangladesh. Using historical case records, weather data, and environmental signals, it projects ward-level cases across 2-, 3-, and 4-week windows to support early public health planning. Our team placed in the Top 30 out of roughly 70 teams in the preliminary round.",
    highlights: [
      "Team Leader & AI/ML Developer: handled dataset processing, EDA, feature engineering, model training/evaluation, and API integration",
      "Forecasts dengue cases over 2-, 3-, and 4-week intervals with outbreak risk classification",
      "Hackathon challenge focused on building a practical dengue case prediction system",
    ],
    techStack: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Random Forest Regression",
      "FastAPI",
      "Joblib",
      "OpenPyXL",
    ],
    links: [
      { label: "Live App", url: "https://al-dengue-system-frontend.vercel.app/" },
      { label: "GitHub", url: "https://github.com/saamiaaa/Al-Dengue-system" },
    ],
  },
  {
    id: "onkur",
    title: "Onkur.",
    category: "Full-Stack & AI Student Platform",
    filterKey: "ai-web",
    date: "Hack the Vibe Hackathon",
    accentTag: "Solo Hackathon Build",
    accentBadgeClass: "bg-[#fae1c8]/90 text-[#8a5124] border-[#f2cfa8]",
    images: [
      { src: "/images/Onkur.png", alt: "Onkur student career and opportunity platform" },
    ],
    summary:
      "Created solo for the Hack the Vibe hackathon, Onkur. is an AI-powered platform helping students across Bangladesh explore universities, career paths, and opportunities in one hub. Structured around Discover, Develop, and Connect, it pairs AI-assisted profile insights and growth dashboards with student community discussions and project sharing.",
    highlights: [
      "Built end-to-end solo: product concept, UI/UX, full-stack web engineering, AI integration, database setup, and deployment",
      "Three core pillars: Discover (universities & careers), Develop (skills & dashboards), and Connect (student community)",
      "Centralizes academic and career opportunities for students in Bangladesh",
    ],
    techStack: [
      "Next.js",
      "React.js",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "AI Integration",
    ],
    links: [
      { label: "Live Demo", url: "https://onkur-plum.vercel.app/" },
      { label: "GitHub", url: "https://github.com/saamiaaa/Onkur" },
    ],
  },
  {
    id: "genesis",
    title: "Genesis",
    category: "Robotics & IoT Hardware",
    filterKey: "robotics-games",
    date: "Oct 2026 – Ongoing",
    accentTag: "Soccer, Sumo & Obstacle Bot Prep",
    accentBadgeClass: "bg-[#e3e8fc]/90 text-[#3c4d8a] border-[#c6d1fa]",
    images: [
      { src: "/images/Genesis.jpg", alt: "Genesis robotic chassis, wiring, and motor setup" },
      { src: "/images/sami.jpg", alt: "Samia working on the Genesis robot build" },
    ],
    summary:
      "Born out of my university's IoT and Robotics Bootcamp—where 10 selected teams trained with mentors and tackled hands-on challenges—Genesis is my foundational robot platform currently being prepped for upcoming competitions across Soccer Bot, Sumo Bot, and Obstacle events. Named after a robotics interest that started back in Class 8, it marks my first real step into building competition bots.",
    highlights: [
      "Selected among 10 teams in the university IoT & Robotics Bootcamp with mentor guidance and weekly practical challenges",
      "Serving as a modular base robot adapted for Soccer Bot, Sumo Bot, and Obstacle challenges",
      "Personal milestone turning a Class 8 curiosity into hands-on robot building and competition prep",
    ],
    techStack: ["Robotics", "IoT", "Motor Control", "Hardware Prototyping"],
    links: [],
  },
  {
    id: "sams-little-bakery",
    title: "Sam's Little Bakery",
    category: "Java OOP Game Project",
    filterKey: "robotics-games",
    date: "Java OOP Course Project",
    accentTag: "First Game • Windows, Mac & Linux",
    accentBadgeClass: "bg-[#f5cfc3]/90 text-[#7a3e38] border-[#e8b6a7]",
    images: [
      { src: "/images/gameThumb.png", alt: "Sam's Little Bakery title artwork by Samia Akhter" },
      { src: "/images/game1.png", alt: "Sam's Little Bakery main menu screen" },
      { src: "/images/game2.png", alt: "Sam's Little Bakery gameplay counter and orders" },
    ],
    summary:
      "My very first game—created for a Java OOP course! Run Sam’s cozy bakery by taking customer and VIP orders at the counter, prepping dough and batter in the kitchen, baking treats in the brick oven without burning them, adding toppings, and playing quick pantry restock mini-games when supplies run low.",
    highlights: [
      "Counter: Take orders, watch customer and VIP timers, and hand over packed bags",
      "Kitchen: Drag ingredients into the bowl, swirl or click to mix/roll, bake trays in the green oven zone, and plate toppings",
      "Restock: Play Catch, Tap, or Harvest mini-games whenever ingredients run low (Windows, Mac & Linux)",
    ],
    techStack: ["Java", "Object-Oriented Programming", "Game Loop & Mini-Games"],
    links: [
      { label: "Play on itch.io", url: "https://saamiaaa.itch.io/samslittlebakery" },
    ],
  },
];

const PROJECT_FILTERS = [
  { id: "all", label: "All Works (6)" },
  { id: "design", label: "UX/UI Design" },
  { id: "ai-web", label: "AI & Web Apps" },
  { id: "robotics-games", label: "Robotics & Games" },
];

const CONTACT_LINKS = [
  {
    label: "Email",
    value: CONTACT_INFO.email,
    href: `mailto:${CONTACT_INFO.email}`,
    badge: "✉️",
  },
  {
    label: "GitHub",
    value: CONTACT_INFO.github,
    href: CONTACT_INFO.github,
    badge: "💻",
  },
  {
    label: "LinkedIn",
    value: CONTACT_INFO.linkedin,
    href: CONTACT_INFO.linkedin,
    badge: "💼",
  },
  {
    label: "Behance",
    value: CONTACT_INFO.behance,
    href: CONTACT_INFO.behance,
    badge: "🎨",
  },
  {
    label: "itch.io",
    value: CONTACT_INFO.itchio,
    href: CONTACT_INFO.itchio,
    badge: "🕹️",
  },
];

function SkillLogoBadge({ item }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (item.iconUrl && !imgFailed) {
    return (
      <img
        src={item.iconUrl}
        alt={`${item.name} logo`}
        onError={() => setImgFailed(true)}
        className="w-7 h-7 object-contain shrink-0"
      />
    );
  }

  if (item.soft) {
    return (
      <span className="w-7 h-7 rounded-lg bg-[#fde2ea] border border-white flex items-center justify-center text-[#b36c66] shrink-0">
        <HeartHandshake className="w-3.5 h-3.5" />
      </span>
    );
  }

  return (
    <span className="w-7 h-7 rounded-lg bg-[#ead7f5]/85 border border-white flex items-center justify-center text-[10px] font-black text-[#6d3e8a] shrink-0">
      {item.badgeText || <Terminal className="w-3.5 h-3.5" />}
    </span>
  );
}

function CursorCompanion() {
  const containerRef = useRef(null);
  const [pupilOffset, setPupilOffset] = useState({ x: 0, y: 0 });
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isWaving, setIsWaving] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;
      const distance = Math.hypot(dx, dy) || 1;

      const maxPupilMove = 4.5;
      const clampedDist = Math.min(distance, 260);
      const nx = (dx / distance) * (clampedDist / 260) * maxPupilMove;
      const ny = (dy / distance) * (clampedDist / 260) * maxPupilMove;

      setPupilOffset({ x: nx, y: ny });

      setTilt({
        x: Math.max(-10, Math.min(10, -(dy / 45))),
        y: Math.max(-12, Math.min(12, dx / 45)),
      });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsWaving(true)}
      onMouseLeave={() => setIsWaving(false)}
      onClick={() => setIsWaving((prev) => !prev)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") setIsWaving((prev) => !prev);
      }}
      aria-label="Interactive cursor-tracking mascot"
      style={{
        transform: `perspective(700px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: "transform 140ms ease-out",
      }}
      className="group relative flex flex-col items-center justify-center rounded-2xl border border-white/85 bg-white/60 backdrop-blur-xl p-6 shadow-[0_8px_24px_rgba(44,40,39,0.06)] select-none cursor-pointer"
    >
      <div className="mb-3 rounded-full border border-white bg-[#fde2ea]/80 px-3.5 py-1 text-xs font-semibold text-[#8f3d58] shadow-2xs">
        {isWaving ? "Hey there! Let's build something cool ✨" : "Cursor tracker active — poke me!"}
      </div>

      <svg
        width="148"
        height="148"
        viewBox="0 0 148 148"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="overflow-visible"
      >
        <rect
          x="36"
          y="10"
          width="22"
          height="46"
          rx="11"
          fill="#ffd6e7"
          stroke="#6d597a"
          strokeWidth="3"
        />
        <rect x="42" y="18" width="10" height="30" rx="5" fill="#ffb3d1" />

        <rect
          x="90"
          y="10"
          width="22"
          height="46"
          rx="11"
          fill="#e4d7ff"
          stroke="#6d597a"
          strokeWidth="3"
        />
        <rect x="96" y="18" width="10" height="30" rx="5" fill="#cbb8ff" />

        <rect
          x="26"
          y="42"
          width="96"
          height="84"
          rx="34"
          fill="#fffdf7"
          stroke="#6d597a"
          strokeWidth="3"
        />

        <ellipse cx="44" cy="88" rx="9" ry="5.5" fill="#ff9ebb" opacity="0.65" />
        <ellipse cx="104" cy="88" rx="9" ry="5.5" fill="#ff9ebb" opacity="0.65" />

        <circle cx="54" cy="74" r="11" fill="#f3efff" stroke="#6d597a" strokeWidth="2.5" />
        <g transform={`translate(${pupilOffset.x}, ${pupilOffset.y})`}>
          <circle cx="54" cy="74" r="5.5" fill="#3d314a" />
          <circle cx="52" cy="72" r="2" fill="#ffffff" />
        </g>

        <circle cx="94" cy="74" r="11" fill="#f3efff" stroke="#6d597a" strokeWidth="2.5" />
        <g transform={`translate(${pupilOffset.x}, ${pupilOffset.y})`}>
          <circle cx="94" cy="74" r="5.5" fill="#3d314a" />
          <circle cx="92" cy="72" r="2" fill="#ffffff" />
        </g>

        <path
          d="M65 92C68 97 80 97 83 92"
          stroke="#6d597a"
          strokeWidth="3"
          strokeLinecap="round"
        />

        <g
          style={{
            transformOrigin: "122px 104px",
            transform: isWaving ? "rotate(-28deg)" : "rotate(0deg)",
            transition: "transform 220ms ease-in-out",
          }}
        >
          <circle
            cx="126"
            cy="98"
            r="11"
            fill="#ffd6e7"
            stroke="#6d597a"
            strokeWidth="3"
          />
        </g>
      </svg>

      <span className="mt-2 text-xs text-[#5c514e]">
        {CONTACT_INFO.location} • Open to internships &amp; entry-level roles
      </span>
    </div>
  );
}

function FullscreenPhotoModal({ lightbox, onClose, onNavigate }) {
  useEffect(() => {
    if (!lightbox) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate(1);
      if (e.key === "ArrowLeft") onNavigate(-1);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightbox, onClose, onNavigate]);

  if (!lightbox) return null;

  const { project, photoIndex } = lightbox;
  const currentPhoto = project.images[photoIndex] || project.images[0];
  const hasMultiple = project.images.length > 1;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1e1918]/85 backdrop-blur-md p-3 sm:p-6"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 8 }}
        transition={{ type: "spring", stiffness: 280, damping: 24 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-6xl max-h-[92vh] flex flex-col rounded-3xl bg-[#fffaf6] border border-white/90 shadow-2xl overflow-hidden"
      >
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 bg-white/80 border-b border-[#b98681]/20">
          <div className="min-w-0">
            <span className="text-[11px] font-black uppercase tracking-wider text-[#b36c66]">
              {project.title} • {project.category}
            </span>
            <p className="text-xs sm:text-sm font-bold text-[#2c2827] truncate">
              {currentPhoto.alt}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {hasMultiple && (
              <span className="px-2.5 py-1 rounded-full bg-[#fde2ea]/80 text-[11px] font-black text-[#8f3d58]">
                {photoIndex + 1} / {project.images.length}
              </span>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close full-screen photo viewer"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#2c2827] text-white text-xs font-bold hover:bg-[#433d3b] transition cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>Close</span>
            </button>
          </div>
        </div>

        <div className="relative flex-1 min-h-[280px] sm:min-h-[420px] flex items-center justify-center bg-[#f6ece6] p-3 sm:p-6 overflow-auto">
          <img
            src={currentPhoto.src}
            alt={currentPhoto.alt}
            className="max-w-full max-h-[70vh] w-auto h-auto object-contain rounded-2xl shadow-md"
          />

          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={() => onNavigate(-1)}
                aria-label="Previous image"
                className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white border border-[#b98681]/30 shadow-md flex items-center justify-center text-[#2c2827] transition cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate(1)}
                aria-label="Next image"
                className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white border border-[#b98681]/30 shadow-md flex items-center justify-center text-[#2c2827] transition cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        {hasMultiple && (
          <div className="flex items-center justify-center gap-2.5 px-4 py-3 bg-white/85 border-t border-[#b98681]/20 overflow-x-auto">
            {project.images.map((img, idx) => (
              <button
                key={img.src}
                type="button"
                onClick={() => onNavigate(idx - photoIndex)}
                className={`relative rounded-xl overflow-hidden border-2 transition shrink-0 cursor-pointer ${
                  idx === photoIndex
                    ? "border-[#b36c66] ring-2 ring-[#f4d6d9] scale-105"
                    : "border-transparent opacity-70 hover:opacity-100"
                }`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-16 h-12 object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

function ProjectShowcaseCard({ project, index, onOpenLightbox }) {
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const currentImg = project.images[activeImgIdx] || project.images[0];

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{
        type: "spring",
        stiffness: 250,
        damping: 24,
        delay: Math.min(index * 0.06, 0.3),
      }}
      whileHover={{ y: -3 }}
      className="group rounded-3xl border border-[#e6d5cf] bg-gradient-to-br from-white/80 via-[#fffaf7]/75 to-[#fdf1ec]/70 backdrop-blur-xl p-5 sm:p-6 shadow-[0_12px_34px_rgba(44,40,39,0.07)] transition-shadow hover:shadow-[0_18px_42px_rgba(179,108,102,0.14)]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 space-y-2.5">
          <div
            onClick={() => onOpenLightbox(project, activeImgIdx)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onOpenLightbox(project, activeImgIdx);
              }
            }}
            className="relative aspect-[16/11] w-full rounded-2xl overflow-hidden border border-white bg-[#f5ebe6] shadow-inner cursor-zoom-in"
          >
            <motion.img
              key={currentImg.src}
              src={currentImg.src}
              alt={currentImg.alt}
              initial={{ opacity: 0.4, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenLightbox(project, activeImgIdx);
              }}
              className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#2c2827]/85 hover:bg-[#2c2827] text-white text-[11px] font-bold backdrop-blur-md shadow-sm transition cursor-pointer"
            >
              <Maximize2 className="w-3 h-3 text-[#f5cfc3]" />
              <span>View Full</span>
            </button>
          </div>

          {project.images.length > 1 && (
            <div className="flex items-center gap-2">
              {project.images.map((img, idx) => (
                <button
                  key={img.src}
                  type="button"
                  onClick={() => setActiveImgIdx(idx)}
                  className={`flex-1 h-14 rounded-xl overflow-hidden border-2 transition cursor-pointer ${
                    idx === activeImgIdx
                      ? "border-[#b36c66] ring-2 ring-[#f4d6d9]/80"
                      : "border-white/80 opacity-70 hover:opacity-100"
                  }`}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-7 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-black uppercase tracking-wider text-[#b36c66]">
                  {project.category}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full border text-[11px] font-bold ${project.accentBadgeClass}`}
                >
                  {project.accentTag}
                </span>
              </div>
              <h2
                style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
                className="text-xl sm:text-2xl font-black text-[#2c2827] mt-1"
              >
                {project.title}
              </h2>
            </div>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 border border-white text-xs font-bold text-[#5c514e]">
              <Calendar className="w-3.5 h-3.5 text-[#c88a84]" />
              <span>{project.date}</span>
            </span>
          </div>

          <p className="text-xs sm:text-sm text-[#2c2827]/95 leading-relaxed">
            {project.summary}
          </p>

          <ul className="space-y-1.5">
            {project.highlights.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2 text-xs text-[#4b423f] leading-relaxed"
              >
                <span className="text-[#c88a84] font-black mt-0.5 shrink-0">
                  ✦
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-1.5 pt-0.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-lg bg-white/75 border border-white text-[11px] font-bold text-[#2c2827]"
              >
                {tech}
              </span>
            ))}
          </div>

          {project.links.length > 0 && (
            <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-[#b98681]/20">
              {project.links.map((link) => (
                <motion.a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#2c2827] hover:bg-[#3f3937] text-white text-xs font-bold transition"
                >
                  <span>{link.label}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#f5cfc3]" />
                </motion.a>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.06,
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

export default function SectionWindow({ sectionId, onClose }) {
  const [isMaximized, setIsMaximized] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [selectedChip, setSelectedChip] = useState("Building with AI");
  const [selectedCourse, setSelectedCourse] = useState("Java OOP (Theory & Lab)");
  const [activeSkillTab, setActiveSkillTab] = useState("all");
  const [copiedValue, setCopiedValue] = useState("");
  const [projectFilter, setProjectFilter] = useState("all");
  const [lightbox, setLightbox] = useState(null);

  const handleCopy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedValue(text);
      setTimeout(() => setCopiedValue(""), 1800);
    } catch {
      // Fallback ignored if clipboard permissions are blocked
    }
  };

  const handleNavigateLightbox = (delta) => {
    setLightbox((prev) => {
      if (!prev) return null;
      const total = prev.project.images.length;
      const nextIdx = (prev.photoIndex + delta + total) % total;
      return { ...prev, photoIndex: nextIdx };
    });
  };

  const windowTitleMap = {
    about: "About Me — Samia Akhter",
    education: "Education — Academic Journey",
    skills: "Skills & Toolkit",
    languages: "Languages",
    projects: "Project Atelier — Curated Works",
    experience: "Experience",
    resume: "Resume",
    contact: "Contact Me",
  };

  const title = windowTitleMap[sectionId] || "Section Window";

  const visibleSkills =
    activeSkillTab === "all"
      ? SKILL_ITEMS
      : SKILL_ITEMS.filter((s) => s.category === activeSkillTab);

  const visibleProjects =
    projectFilter === "all"
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.filterKey === projectFilter);

  const isProjectAtelier = sectionId === "projects";

  return (
    <>
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ type: "spring", stiffness: 280, damping: 24 }}
        className={`w-full ${
          isMaximized || isProjectAtelier ? "max-w-6xl" : "max-w-4xl"
        } mx-auto overflow-hidden transition-all duration-300 ${
          isProjectAtelier
            ? "rounded-[30px] bg-gradient-to-br from-[#fffaf7]/85 via-[#fdf2ee]/80 to-[#f5ecfa]/80 backdrop-blur-2xl border-2 border-white shadow-[0_28px_72px_rgba(44,40,39,0.16)]"
            : "rounded-[24px] bg-[#fffaf6]/70 backdrop-blur-2xl border border-white/85 shadow-[0_24px_64px_rgba(44,40,39,0.18),inset_0_1px_1px_rgba(255,255,255,0.9)]"
        }`}
      >
        {isProjectAtelier ? (
          <div className="px-5 sm:px-7 py-3.5 flex items-center justify-between gap-3 bg-gradient-to-r from-[#fde2ea]/65 via-white/70 to-[#ead7f5]/65 border-b border-[#b98681]/20">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#2c2827] text-white shadow-2xs">
                <FolderKanban className="w-4 h-4 text-[#f5cfc3]" />
              </span>
              <div>
                <span className="text-[11px] font-black uppercase tracking-widest text-[#b36c66] block leading-none">
                  Studio Archive
                </span>
                <span
                  style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
                  className="text-xs sm:text-sm font-black text-[#2c2827]"
                >
                  {title}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsMinimized((prev) => !prev)}
                className="px-3 py-1.5 rounded-xl bg-white/75 hover:bg-white border border-white text-[11px] font-bold text-[#2c2827] transition cursor-pointer"
              >
                {isMinimized ? "Expand" : "Compact"}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#2c2827] hover:bg-[#423c3a] text-white text-[11px] font-bold transition cursor-pointer"
              >
                <X className="w-3.5 h-3.5 text-[#f5cfc3]" />
                <span>Back Home</span>
              </button>
            </div>
          </div>
        ) : (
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
        )}

        {!isMinimized && (
          <div className="p-6 sm:p-8 space-y-6">
            {sectionId === "about" && (
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-6"
              >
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
            )}

            {sectionId === "education" && (
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-6"
              >
                <motion.div
                  variants={itemVariants}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#b98681]/20"
                >
                  <div>
                    <h1
                      style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
                      className="text-2xl sm:text-3xl font-black text-[#2c2827]"
                    >
                      Education
                    </h1>
                    <p className="text-xs sm:text-sm text-[#5c514e] mt-0.5">
                      University coursework, leadership, and my school years in Doha &amp; Chattogram.
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 self-start sm:self-auto px-3 py-1 rounded-full bg-white/75 border border-white text-xs font-bold text-[#b36c66]">
                    <GraduationCap className="w-4 h-4" />
                    <span>2011 – Present</span>
                  </span>
                </motion.div>

                <motion.div
                  variants={itemVariants}
                  whileHover={{ y: -2 }}
                  transition={{ type: "spring", stiffness: 300, damping: 22 }}
                  className="p-5 sm:p-6 rounded-2xl bg-white/55 border border-white/85 shadow-[0_8px_24px_rgba(44,40,39,0.06)] space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                    <div>
                      <div className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-[#b36c66]">
                        <Cpu className="w-3.5 h-3.5" />
                        <span>B.Sc. in Computer Science &amp; Engineering</span>
                      </div>
                      <h2
                        style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
                        className="text-lg sm:text-xl font-black text-[#2c2827] mt-0.5"
                      >
                        East Delta University
                      </h2>
                      <p className="text-xs sm:text-sm text-[#5c514e]">
                        Chattogram, Bangladesh • Currently in 4th Semester
                      </p>
                    </div>

                    <div className="flex flex-wrap sm:flex-col sm:items-end gap-1.5">
                      <span className="px-3 py-1 rounded-full bg-[#f4d6d9]/80 text-[#8c4a45] text-xs font-black">
                        CGPA: 3.84 / 4.00
                      </span>
                      <span className="text-xs font-semibold text-[#5c514e]">
                        Sep 2025 – Present (Exp. 2029)
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 text-xs font-bold">
                    <span className="px-3 py-1 rounded-full bg-[#fae1c8]/80 text-[#8a5124] border border-white/80">
                      Sub-Executive Member — Robotics Club
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#ead7f5]/75 text-[#6d3e8a] border border-white/80">
                      4th Semester Enrolled
                    </span>
                  </div>

                  <div className="space-y-2 pt-1">
                    <p className="text-xs font-black uppercase tracking-wider text-[#5c514e] flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-[#c88a84]" />
                      <span>Current Courses (4th Semester)</span>
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {CURRENT_COURSES.map((course) => {
                        const active = selectedCourse === course;
                        return (
                          <motion.button
                            key={course}
                            type="button"
                            whileHover={{ scale: 1.04 }}
                            whileTap={{ scale: 0.96 }}
                            onClick={() => setSelectedCourse(course)}
                            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                              active
                                ? "bg-[#2c2827] text-white border-[#2c2827] shadow-xs"
                                : "bg-white/75 text-[#2c2827] border-white hover:bg-white"
                            }`}
                          >
                            {course}
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  variants={itemVariants}
                  whileHover={{ y: -2 }}
                  transition={{ type: "spring", stiffness: 300, damping: 22 }}
                  className="p-5 sm:p-6 rounded-2xl bg-white/55 border border-white/85 shadow-[0_8px_24px_rgba(44,40,39,0.06)] space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                    <div>
                      <div className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-[#b36c66]">
                        <Award className="w-3.5 h-3.5" />
                        <span>High School &amp; College (11th–12th Standard)</span>
                      </div>
                      <h2
                        style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
                        className="text-lg sm:text-xl font-black text-[#2c2827] mt-0.5"
                      >
                        Bangladesh Mashhoor-ul-Haq Memorial High School &amp; College
                      </h2>
                      <p className="text-xs sm:text-sm text-[#5c514e]">
                        Doha, Qatar • Completed full school &amp; college years here
                      </p>
                    </div>

                    <div className="flex flex-wrap sm:flex-col sm:items-end gap-1.5">
                      <span className="px-3 py-1 rounded-full bg-[#d9efe6]/85 text-[#2e6b54] text-xs font-black">
                        10th: GPA 5.00 • 12th: GPA 5.00
                      </span>
                      <span className="text-xs font-semibold text-[#5c514e]">
                        2011 – 2024
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    {SCHOOL_HIGHLIGHTS.map((highlight) => (
                      <motion.div
                        key={highlight}
                        whileHover={{ x: 3 }}
                        transition={{ type: "spring", stiffness: 350, damping: 22 }}
                        className="flex items-start gap-2 p-2.5 rounded-xl bg-white/65 border border-white/80 text-xs font-semibold text-[#2c2827]"
                      >
                        <span className="text-[#c88a84] font-black mt-0.5">✦</span>
                        <span>{highlight}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            )}

            {sectionId === "skills" && (
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-6"
              >
                <motion.div
                  variants={itemVariants}
                  className="pb-4 border-b border-[#b98681]/20"
                >
                  <h1
                    style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
                    className="text-2xl sm:text-3xl font-black text-[#2c2827]"
                  >
                    Skills &amp; Toolkit
                  </h1>
                  <p className="font-display italic text-base text-[#b36c66] mt-0.5">
                    languages, frameworks, hardware, design tools &amp; teamwork
                  </p>
                </motion.div>

                <motion.div variants={itemVariants} className="flex flex-wrap gap-2">
                  {SKILL_CATEGORIES.map((cat) => {
                    const active = activeSkillTab === cat.id;
                    return (
                      <motion.button
                        key={cat.id}
                        type="button"
                        whileHover={{ scale: 1.04, y: -1 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={() => setActiveSkillTab(cat.id)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition cursor-pointer ${
                          active
                            ? "bg-[#2c2827] text-white border-[#2c2827] shadow-sm"
                            : "bg-white/60 text-[#2c2827] border-white/85 hover:bg-white/85"
                        }`}
                      >
                        {cat.label}
                      </motion.button>
                    );
                  })}
                </motion.div>

                <AnimatePresence mode="popLayout">
                  <motion.div
                    layout
                    className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3"
                  >
                    {visibleSkills.map((skill, index) => (
                      <motion.div
                        key={skill.name}
                        layout
                        initial={{ opacity: 0, scale: 0.9, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{
                          type: "spring",
                          stiffness: 320,
                          damping: 22,
                          delay: Math.min(index * 0.02, 0.25),
                        }}
                        whileHover={{
                          scale: 1.04,
                          y: -3,
                          rotate: index % 2 === 0 ? 1 : -1,
                        }}
                        className="flex items-center gap-3 p-3 rounded-2xl border backdrop-blur-xl bg-white/50 border-white/85 hover:bg-white/80 shadow-2xs transition"
                      >
                        <SkillLogoBadge item={skill} />
                        <span
                          style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
                          className="text-xs sm:text-[13px] font-bold text-[#2c2827] leading-snug"
                        >
                          {skill.name}
                        </span>
                      </motion.div>
                    ))}
                  </motion.div>
                </AnimatePresence>

                <motion.div
                  variants={itemVariants}
                  className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2"
                >
                  <div className="p-3.5 rounded-2xl bg-white/50 border border-white/80 space-y-1">
                    <div className="flex items-center gap-1.5 text-xs font-black text-[#8a5124]">
                      <Bot className="w-3.5 h-3.5" />
                      <span>Robotics &amp; IoT</span>
                    </div>
                    <p className="text-xs text-[#5c514e]">
                      ESP32, Microcontrollers, Motor Control &amp; Robotics Concepts
                    </p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-white/50 border border-white/80 space-y-1">
                    <div className="flex items-center gap-1.5 text-xs font-black text-[#6d3e8a]">
                      <Layers className="w-3.5 h-3.5" />
                      <span>CS Fundamentals</span>
                    </div>
                    <p className="text-xs text-[#5c514e]">
                      Data Structures &amp; Algorithms, OOP &amp; Operating Systems
                    </p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-white/50 border border-white/80 space-y-1">
                    <div className="flex items-center gap-1.5 text-xs font-black text-[#8c4a45]">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Soft Skills</span>
                    </div>
                    <p className="text-xs text-[#5c514e]">
                      Teamwork, Adaptability, Communication, Multitasking &amp; Attention to Detail
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            )}

            {sectionId === "languages" && (
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-6"
              >
                <motion.div
                  variants={itemVariants}
                  className="pb-4 border-b border-[#b98681]/20"
                >
                  <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#b36c66]">
                    <Languages className="w-3.5 h-3.5" />
                    <span>Spoken &amp; Written</span>
                  </div>
                  <h1
                    style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
                    className="text-2xl sm:text-3xl font-black text-[#2c2827] mt-0.5"
                  >
                    Languages
                  </h1>
                </motion.div>

                <motion.div
                  variants={itemVariants}
                  className="grid grid-cols-1 sm:grid-cols-3 gap-3.5"
                >
                  {LANGUAGES_LIST.map((item) => (
                    <div
                      key={item.language}
                      className={`p-4 rounded-2xl border backdrop-blur-xl shadow-2xs ${item.badgeTint}`}
                    >
                      <div
                        style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
                        className="text-base font-black text-[#2c2827]"
                      >
                        {item.language}
                      </div>
                      <div className="text-xs font-bold mt-1">
                        {item.proficiency}
                      </div>
                    </div>
                  ))}
                </motion.div>

                <motion.div
                  variants={itemVariants}
                  className="p-4 rounded-2xl bg-white/65 border border-white/85 text-xs sm:text-sm font-semibold text-[#2c2827]"
                >
                  Scored <span className="font-black text-[#b36c66]">7.5</span> on
                  the IELTS exam in <span className="font-black">2023</span>.
                </motion.div>
              </motion.div>
            )}

            {sectionId === "projects" && (
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-6"
              >
                <motion.div
                  variants={itemVariants}
                  className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-[#b98681]/25"
                >
                  <div>
                    <p className="font-display italic text-base sm:text-lg text-[#b36c66]">
                      selected builds, prototypes &amp; creative experiments
                    </p>
                    <h1
                      style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
                      className="text-2xl sm:text-3xl font-black text-[#2c2827] mt-0.5"
                    >
                      Projects Showcase
                    </h1>
                    <p className="text-xs sm:text-sm text-[#5c514e] mt-1 max-w-2xl">
                      Click any project image to inspect it in full window, or
                      filter by track below.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 p-1 rounded-2xl bg-white/65 border border-white">
                    {PROJECT_FILTERS.map((tab) => {
                      const active = projectFilter === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setProjectFilter(tab.id)}
                          className={`relative px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                            active ? "text-white" : "text-[#2c2827] hover:bg-white/60"
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="projectFilterPill"
                              transition={{ type: "spring", stiffness: 360, damping: 28 }}
                              className="absolute inset-0 rounded-xl bg-[#2c2827] -z-0"
                            />
                          )}
                          <span className="relative z-10">{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>

                <AnimatePresence mode="popLayout">
                  <motion.div layout className="space-y-6">
                    {visibleProjects.map((project, index) => (
                      <ProjectShowcaseCard
                        key={project.id}
                        project={project}
                        index={index}
                        onOpenLightbox={(proj, idx) =>
                          setLightbox({ project: proj, photoIndex: idx })
                        }
                      />
                    ))}
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            )}

            {sectionId === "contact" && (
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-6"
              >
                <motion.div
                  variants={itemVariants}
                  className="pb-4 border-b border-[#b98681]/20"
                >
                  <p className="text-xs font-black uppercase tracking-wider text-[#b36c66]">
                    Get In Touch
                  </p>
                  <h1
                    style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
                    className="text-2xl sm:text-3xl font-black text-[#2c2827] mt-0.5"
                  >
                    Contact Me
                  </h1>
                  <p className="text-xs sm:text-sm text-[#5c514e] mt-1 max-w-2xl">
                    Exploring internships and entry-level roles in full-stack
                    development, UI/UX design, or AI engineering—or just want to
                    chat about cozy games and creative code? Reach out anytime!
                  </p>
                </motion.div>

                <motion.div
                  variants={itemVariants}
                  className="grid grid-cols-1 items-center gap-6 md:grid-cols-12"
                >
                  <div className="md:col-span-5">
                    <CursorCompanion />
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:col-span-7">
                    {CONTACT_LINKS.map((item) => {
                      const isExternal = item.href.startsWith("http");
                      const isCopied = copiedValue === item.value;

                      return (
                        <div
                          key={item.label}
                          className="flex items-center justify-between rounded-2xl border border-white/85 bg-white/60 backdrop-blur-xl p-3.5 shadow-2xs transition hover:-translate-y-0.5 hover:bg-white/80"
                        >
                          <a
                            href={item.href}
                            target={isExternal ? "_blank" : undefined}
                            rel={isExternal ? "noopener noreferrer" : undefined}
                            className="flex min-w-0 flex-1 items-center gap-3"
                          >
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#fde2ea]/75 border border-white text-base">
                              {item.badge}
                            </span>
                            <div className="min-w-0">
                              <div className="text-[11px] font-black uppercase tracking-wide text-[#b36c66]">
                                {item.label}
                              </div>
                              <div className="truncate text-xs sm:text-sm font-bold text-[#2c2827]">
                                {item.value}
                              </div>
                            </div>
                          </a>

                          <button
                            type="button"
                            onClick={() => handleCopy(item.value)}
                            className="ml-2 shrink-0 rounded-lg border border-white/90 bg-white/75 px-2.5 py-1 text-[11px] font-bold text-[#2c2827] transition hover:bg-white cursor-pointer"
                          >
                            {isCopied ? "Copied!" : "Copy"}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              </motion.div>
            )}

            {sectionId !== "about" &&
              sectionId !== "education" &&
              sectionId !== "skills" &&
              sectionId !== "languages" &&
              sectionId !== "projects" &&
              sectionId !== "contact" && (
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

      <AnimatePresence>
        {lightbox && (
          <FullscreenPhotoModal
            lightbox={lightbox}
            onClose={() => setLightbox(null)}
            onNavigate={handleNavigateLightbox}
          />
        )}
      </AnimatePresence>
    </>
  );
}