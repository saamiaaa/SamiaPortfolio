"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, FolderOpen, AppWindow, ArrowRight, X } from "lucide-react";
import {
  MENU_SECTIONS,
  MORE_SECTIONS,
  DOCK_PROJECTS,
} from "@/data/portfolioData";

export default function SpotlightSearch({
  isOpen,
  onClose,
  onSelectSection,
  onOpenProject,
}) {
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  // Global Cmd+K / Ctrl+K & Escape shortcut
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (isOpen) onClose();
        else inputRef.current?.focus();
      }
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  const allSections = [...MENU_SECTIONS, ...MORE_SECTIONS];
  const q = query.trim().toLowerCase();

  const matchedProjects = DOCK_PROJECTS.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.tagline.toLowerCase().includes(q) ||
      p.tech.some((t) => t.toLowerCase().includes(q))
  );

  const matchedSections = allSections.filter((s) =>
    s.label.toLowerCase().includes(q)
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-[#2c2827]/25 backdrop-blur-xs"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl bg-[#fffaf6]/95 backdrop-blur-2xl border border-[#b98681]/40 shadow-2xl overflow-hidden"
          >
            {/* Search Input Bar */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#b98681]/20">
              <Search className="w-5 h-5 text-[#c88a84] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects, skills (Python, Next.js, Java), or sections..."
                className="w-full bg-transparent text-sm text-[#2c2827] placeholder-[#5c514e]/70 focus:outline-none"
              />
              <button
                onClick={onClose}
                className="p-1 rounded-lg hover:bg-[#c88a84]/15 text-[#5c514e] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-80 overflow-y-auto p-2 space-y-3">
              {matchedProjects.length > 0 && (
                <div>
                  <p className="px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wider text-[#5c514e]">
                    Project Apps
                  </p>
                  <div className="space-y-1">
                    {matchedProjects.map((project) => (
                      <button
                        key={project.id}
                        onClick={() => {
                          onOpenProject(project);
                          onClose();
                        }}
                        className="w-full flex items-center justify-between px-2.5 py-2 rounded-xl hover:bg-[#f4d6d9]/60 transition text-left cursor-pointer group"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src={project.icon}
                            alt={project.title}
                            className="w-8 h-8 rounded-[22.5%] object-cover border border-white/70 shadow-xs shrink-0"
                          />
                          <div className="truncate">
                            <p className="text-xs font-bold text-[#2c2827] flex items-center gap-1.5">
                              {project.title}
                              <AppWindow className="w-3 h-3 text-[#c88a84]" />
                            </p>
                            <p className="text-[11px] text-[#5c514e] truncate">
                              {project.tech.join(" • ")}
                            </p>
                          </div>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-[#c88a84] opacity-0 group-hover:opacity-100 transition shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {matchedSections.length > 0 && (
                <div>
                  <p className="px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wider text-[#5c514e]">
                    Portfolio Sections
                  </p>
                  <div className="space-y-1">
                    {matchedSections.map((section) => (
                      <button
                        key={section.id}
                        onClick={() => {
                          onSelectSection(section.id);
                          onClose();
                        }}
                        className="w-full flex items-center justify-between px-2.5 py-2 rounded-xl hover:bg-[#f4d6d9]/60 transition text-left cursor-pointer group"
                      >
                        <span className="flex items-center gap-2.5 text-xs font-semibold text-[#2c2827]">
                          <FolderOpen className="w-4 h-4 text-[#c88a84]" />
                          {section.label}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#c88a84] opacity-0 group-hover:opacity-100 transition" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {matchedProjects.length === 0 && matchedSections.length === 0 && (
                <p className="py-8 text-center text-xs text-[#5c514e]">
                  No matching apps or sections found for “{query}”.
                </p>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}