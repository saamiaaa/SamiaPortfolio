"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { DOCK_PROJECTS } from "@/data/portfolioData";

export default function ProjectDock({ openProjectId, onOpenProject }) {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <div className="fixed bottom-3 left-1/2 -translate-x-1/2 z-40 max-w-[95vw]">
      <div
        onMouseLeave={() => setHoveredId(null)}
        className="flex items-end gap-1.5 sm:gap-2 px-3 pt-3 pb-2 rounded-2xl bg-white/45 backdrop-blur-2xl border border-white/80 shadow-[0_12px_32px_rgba(44,40,39,0.14),inset_0_1px_0_rgba(255,255,255,0.9)]"
      >
        {DOCK_PROJECTS.map((project) => {
          const isHovered = hoveredId === project.id;
          const isOpen = openProjectId === project.id;

          return (
            <div
              key={project.id}
              className="relative flex flex-col items-center shrink-0 group"
              onMouseEnter={() => setHoveredId(project.id)}
            >
              {/* Tooltip */}
              <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-150 -top-8 absolute px-2 py-0.5 rounded-md bg-[#2c2827]/90 text-white text-[10.5px] font-semibold whitespace-nowrap shadow-md">
                {project.title}
              </span>

              {/* Compact Dock App Icon */}
              <motion.button
                type="button"
                onClick={() => onOpenProject(project)}
                animate={{
                  scale: isHovered ? 1.24 : 1,
                  y: isHovered ? -6 : 0,
                }}
                transition={{ type: "spring", stiffness: 320, damping: 20 }}
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-[11px] overflow-hidden border border-white/85 shadow-sm cursor-pointer focus:outline-none"
                aria-label={project.title}
              >
                <img
                  src={project.icon}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </motion.button>

              {/* Active Dot */}
              <span
                className={`mt-1 w-1 h-1 rounded-full bg-[#c88a84] transition-opacity ${
                  isOpen ? "opacity-100" : "opacity-0"
                }`}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}