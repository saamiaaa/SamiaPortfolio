"use client";

import { motion } from "framer-motion";
import {
  ArrowLeft,
  GraduationCap,
  Code2,
  Briefcase,
  Award,
  Trophy,
  FileText,
  Languages,
  Mail,
  MapPin,
  ExternalLink,
  FolderGit2,
} from "lucide-react";
import { CONTACT_INFO, DOCK_PROJECTS } from "@/data/portfolioData";

const SECTION_TITLES = {
  about: "About Me",
  education: "Education",
  skills: "Skills",
  projects: "All Projects",
  experience: "Experience",
  certifications: "Certifications",
  honors: "Honors & Awards",
  resume: "Resume",
  languages: "Languages",
  contact: "Contact Me",
};

export default function SectionWindow({
  sectionId,
  onClose,
  onOpenProject,
}) {
  if (!sectionId) return null;

  return (
    <motion.div
      key={sectionId}
      initial={{ opacity: 0, scale: 0.95, y: 14 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: 14 }}
      transition={{ duration: 0.22 }}
      className="w-full max-w-3xl mx-auto rounded-[28px] bg-[#fffaf6]/90 backdrop-blur-2xl border border-[#b98681]/40 shadow-[0_24px_60px_rgba(44,40,39,0.15)] overflow-hidden"
    >
      {/* macOS Window Title Bar */}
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
          {SECTION_TITLES[sectionId] || "Portfolio"}
        </span>

        <button
          onClick={onClose}
          className="flex items-center gap-1 text-[11px] font-semibold text-[#5c514e] hover:text-[#2c2827] cursor-pointer"
        >
          <ArrowLeft className="w-3 h-3" /> Desktop
        </button>
      </div>

      {/* Section Content Body */}
      <div className="p-6 sm:p-8 max-h-[68vh] overflow-y-auto space-y-5">
        {sectionId === "about" && (
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-bold">About Me</h2>
            <p className="text-sm text-[#2c2827] leading-relaxed">
              I’m <strong>{CONTACT_INFO.name}</strong>, a Computer Science &
              Engineering undergraduate student passionate about building
              full-stack web apps, intuitive UI/UX experiences, AI-powered
              tools, and creative software.
            </p>
            <p className="text-sm text-[#5c514e] leading-relaxed">
              From designing clean interfaces in Figma to shipping Next.js &
              Python hackathon platforms, Java games, and ESP32 robotics
              hardware, I enjoy turning ideas into polished, interactive
              products.
            </p>
          </div>
        )}

        {sectionId === "education" && (
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-bold flex items-center gap-2">
              <GraduationCap className="w-6 h-6 text-[#c88a84]" /> Education
            </h2>
            <div className="p-4 rounded-2xl bg-[#f8f3ee] border border-[#b98681]/30 space-y-1">
              <div className="flex flex-wrap justify-between gap-2">
                <h3 className="font-bold text-base">
                  B.Sc. in Computer Science & Engineering (CSE)
                </h3>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#f4d6d9]">
                  2025 – Present
                </span>
              </div>
              <p className="text-sm font-medium text-[#c88a84]">
                East Delta University • Chattogram, Bangladesh
              </p>
              <p className="text-xs text-[#5c514e] pt-1">
                Relevant Coursework: Data Structures & Algorithms, Object-Oriented
                Programming (Java), Structured Programming (C/C++), Digital Logic
                & Electrical Circuits.
              </p>
            </div>
          </div>
        )}

        {sectionId === "skills" && (
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-bold flex items-center gap-2">
              <Code2 className="w-6 h-6 text-[#c88a84]" /> Technical Skills
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {[
                {
                  category: "Programming Languages",
                  items: ["C", "C++", "Java", "Python", "JavaScript"],
                },
                {
                  category: "Frontend & Web",
                  items: ["Next.js", "React", "HTML5", "CSS3", "Tailwind CSS", "Framer Motion"],
                },
                {
                  category: "Backend, AI & Databases",
                  items: ["Node.js", "FastAPI", "MongoDB", "Gemini API", "Machine Learning"],
                },
                {
                  category: "Design & Hardware Tools",
                  items: ["Figma", "Canva", "Adobe XD", "Git & GitHub", "ESP32 / Arduino", "Fusion 360"],
                },
              ].map((group) => (
                <div
                  key={group.category}
                  className="p-4 rounded-2xl bg-[#f8f3ee] border border-[#b98681]/25 space-y-2"
                >
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#5c514e]">
                    {group.category}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-lg bg-[#fffaf6] border border-[#b98681]/30 text-xs font-semibold"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {sectionId === "projects" && (
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-bold flex items-center gap-2">
              <FolderGit2 className="w-6 h-6 text-[#c88a84]" /> Featured Projects
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {DOCK_PROJECTS.map((proj) => (
                <button
                  key={proj.id}
                  onClick={() => onOpenProject(proj)}
                  className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#f8f3ee] hover:bg-[#f4d6d9]/50 border border-[#b98681]/30 text-left transition cursor-pointer"
                >
                  <img
                    src={proj.icon}
                    alt={proj.title}
                    className="w-12 h-12 rounded-[22.5%] object-cover border border-white shadow-xs shrink-0"
                  />
                  <div className="min-w-0">
                    <h3 className="font-bold text-sm">{proj.title}</h3>
                    <p className="text-xs text-[#5c514e] line-clamp-2 mt-0.5">
                      {proj.tagline}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {sectionId === "experience" && (
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-bold flex items-center gap-2">
              <Briefcase className="w-6 h-6 text-[#c88a84]" /> Experience & Hackathons
            </h2>
            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-[#f8f3ee] border border-[#b98681]/25">
                <h3 className="font-bold text-sm">
                  Hackathon Competitor & Full-Stack Builder
                </h3>
                <p className="text-xs text-[#c88a84] font-semibold">
                  HACK THE VIBE 2026 & AI Engineering Hackathons
                </p>
                <p className="text-xs text-[#5c514e] mt-1 leading-relaxed">
                  Built and shipped rapid full-stack and AI applications including
                  Onkur. and DengueSense under tight competition deadlines.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-[#f8f3ee] border border-[#b98681]/25">
                <h3 className="font-bold text-sm">
                  UI/UX Designer & Independent Developer
                </h3>
                <p className="text-xs text-[#c88a84] font-semibold">
                  Behance • GitHub • Freelance & Academic Projects
                </p>
                <p className="text-xs text-[#5c514e] mt-1 leading-relaxed">
                  Designed end-to-end mobile and web case studies (Cravya,
                  Watheefa Qatar) and developed interactive software & hardware
                  prototypes.
                </p>
              </div>
            </div>
          </div>
        )}

        {sectionId === "certifications" && (
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-bold flex items-center gap-2">
              <Award className="w-6 h-6 text-[#c88a84]" /> Certifications
            </h2>
            <div className="p-4 rounded-2xl bg-[#f8f3ee] border border-[#b98681]/25 text-sm text-[#5c514e]">
              Add your completed online courses, workshops, or technical
              certifications here (e.g., Web Development, Python, UI/UX, or AI
              certificates).
            </div>
          </div>
        )}

        {sectionId === "honors" && (
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-bold flex items-center gap-2">
              <Trophy className="w-6 h-6 text-[#c88a84]" /> Honors & Awards
            </h2>
            <div className="p-4 rounded-2xl bg-[#f8f3ee] border border-[#b98681]/25 space-y-1">
              <h3 className="font-bold text-sm">
                Hackathon & Competitive Programming Milestones
              </h3>
              <p className="text-xs text-[#5c514e]">
                Highlight your hackathon recognitions, merit scholarships, or
                competitive coding achievements here.
              </p>
            </div>
          </div>
        )}

        {sectionId === "resume" && (
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-bold flex items-center gap-2">
              <FileText className="w-6 h-6 text-[#c88a84]" /> Resume
            </h2>
            <p className="text-sm text-[#5c514e]">
              Drop your PDF resume inside <code className="px-1.5 py-0.5 rounded bg-[#f8f3ee]">public/resume.pdf</code> to enable one-click viewing and downloading!
            </p>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2c2827] text-white text-xs font-semibold hover:opacity-90 transition"
            >
              Open Resume PDF <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        )}

        {sectionId === "languages" && (
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-bold flex items-center gap-2">
              <Languages className="w-6 h-6 text-[#c88a84]" /> Languages
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { lang: "English", level: "Fluent / Professional" },
                { lang: "Bengali", level: "Native" },
                { lang: "Arabic / Hindi", level: "Conversational" },
              ].map((item) => (
                <div
                  key={item.lang}
                  className="p-4 rounded-2xl bg-[#f8f3ee] border border-[#b98681]/25"
                >
                  <h3 className="font-bold text-sm">{item.lang}</h3>
                  <p className="text-xs text-[#5c514e] mt-0.5">{item.level}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {sectionId === "contact" && (
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-bold flex items-center gap-2">
              <Mail className="w-6 h-6 text-[#c88a84]" /> Contact Me
            </h2>
            <p className="text-sm text-[#5c514e]">
              I’m currently open to software engineering, frontend, UI/UX, and
              AI internships or roles. Reach out anytime!
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="flex items-center gap-2.5 p-3.5 rounded-2xl bg-[#f8f3ee] hover:bg-[#f4d6d9]/60 border border-[#b98681]/30 font-semibold transition"
              >
                <Mail className="w-4 h-4 text-[#c88a84]" />
                <span>{CONTACT_INFO.email}</span>
              </a>
              <div className="flex items-center gap-2.5 p-3.5 rounded-2xl bg-[#f8f3ee] border border-[#b98681]/30 font-semibold">
                <MapPin className="w-4 h-4 text-[#c88a84]" />
                <span>{CONTACT_INFO.location}</span>
              </div>
              <a
                href={CONTACT_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3.5 rounded-2xl bg-[#2c2827] text-white font-semibold hover:opacity-90 transition"
              >
                <span>GitHub (@saamiaaa)</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={CONTACT_INFO.behance}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3.5 rounded-2xl bg-[#c88a84] text-white font-semibold hover:opacity-90 transition"
              >
                <span>Behance Portfolio</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}