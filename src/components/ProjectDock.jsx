"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { DOCK_PROJECTS } from "@/data/portfolioData";

function DockIcon({ project, mouseX, isOpen, onOpenProject }) {
  const ref = useRef(null);

  // Calculate horizontal distance from cursor to the center of this icon
  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  // Smooth macOS magnification curve: 54px base -> 84px at cursor center
  const widthSync = useTransform(distance, [-140, 0, 140], [54, 84, 54]);
  const width = useSpring(widthSync, {
    mass: 0.1,
    stiffness: 180,
    damping: 14,
  });

  return (
    <div className="group relative flex flex-col items-center">
      {/* Floating App Name Pill Above Icon */}
      <span className="pointer-events-none absolute -top-9 px-2.5 py-1 rounded-lg bg-[#fffaf6]/95 border border-[#b98681]/35 shadow-md text-[11.5px] font-semibold text-[#2c2827] whitespace-nowrap opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-150">
        {project.title}
      </span>

      {/* App Squircle Button */}
      <motion.button
        ref={ref}
        style={{ width, height: width }}
        whileTap={{ scale: 0.9 }}
        onClick={() => onOpenProject(project)}
        className="relative rounded-[22.5%] overflow-hidden shadow-md border border-white/60 bg-[#fffaf6] cursor-pointer focus:outline-none"
        aria-label={`Open ${project.title}`}
      >
        <img
          src={project.icon}
          alt={project.title}
          className="w-full h-full object-cover pointer-events-none"
        />
      </motion.button>

      {/* Active App Dot Indicator */}
      <span
        className={`mt-1 w-1.5 h-1.5 rounded-full transition-opacity duration-200 ${
          isOpen ? "bg-[#2c2827] opacity-85" : "opacity-0"
        }`}
      />
    </div>
  );
}

export default function ProjectDock({ openProjectId, onOpenProject }) {
  const mouseX = useMotionValue(Infinity);

  return (
    <div className="fixed bottom-3 left-1/2 -translate-x-1/2 z-40 max-w-[95vw]">
      <motion.div
        onMouseMove={(e) => mouseX.set(e.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="flex items-end gap-2.5 sm:gap-3.5 px-3.5 pt-2.5 pb-1.5 rounded-[26px] bg-[#fffaf6]/65 backdrop-blur-2xl border border-[#b98681]/35 shadow-[0_14px_36px_rgba(44,40,39,0.16)]"
      >
        {DOCK_PROJECTS.map((project) => (
          <DockIcon
            key={project.id}
            project={project}
            mouseX={mouseX}
            isOpen={openProjectId === project.id}
            onOpenProject={onOpenProject}
          />
        ))}
      </motion.div>
    </div>
  );
}